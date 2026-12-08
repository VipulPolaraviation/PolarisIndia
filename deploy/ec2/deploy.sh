#!/usr/bin/env bash
#
# Deploy the site to the EC2 instance. Run from the repo root on your laptop:
#
#   HOST=<public-ip-or-dns> ./deploy/ec2/deploy.sh
#
# Optional overrides:
#   KEY=~/Downloads/polarisAviation.pem   path to the .pem
#   SSH_USER=ubuntu                       skip user auto-detection
#   SKIP_BUILD=1                          push files + restart, no rebuild
#
# The build runs ON THE INSTANCE, not here. Building locally on macOS/arm64
# would ship a macOS `sharp` binary to Linux and silently break /_next/image —
# the thing that shrinks the multi-MB hero PNGs.

set -euo pipefail

KEY="${KEY:-$HOME/Downloads/polarisAviation.pem}"
APP_DIR=/var/www/polaris
HOST="${HOST:-}"

log()  { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }
fail() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$1" >&2; exit 1; }

[ -n "$HOST" ] || fail "Set HOST to the instance's public IP or DNS name."
[ -f "$KEY" ]  || fail "Key not found at $KEY (override with KEY=...)."

# ssh refuses to use a key that others can read.
chmod 400 "$KEY"

SSH_OPTS=(-i "$KEY" -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15)

# ------------------------------------------------------------ which SSH user?
# Depends on the AMI: Ubuntu images use `ubuntu`, Amazon Linux uses `ec2-user`,
# Debian uses `admin`. Probe instead of asking.
if [ -z "${SSH_USER:-}" ]; then
  log "Detecting SSH user"
  for candidate in ubuntu ec2-user admin fedora centos; do
    if ssh "${SSH_OPTS[@]}" -o BatchMode=yes "$candidate@$HOST" true 2>/dev/null; then
      SSH_USER="$candidate"
      break
    fi
  done
  [ -n "${SSH_USER:-}" ] || fail "Could not SSH in as ubuntu/ec2-user/admin. Check the security group allows port 22 from your IP, that the instance is running, and that this is the right key."
fi
echo "Connecting as $SSH_USER@$HOST"

SSH=(ssh "${SSH_OPTS[@]}" "$SSH_USER@$HOST")

# --------------------------------------------------------------- sanity checks
"${SSH[@]}" 'command -v node >/dev/null && command -v nginx >/dev/null' \
  || fail "node/nginx missing on the instance — run deploy/ec2/bootstrap.sh there first."

# ------------------------------------------------------------------ push source
# Ship sources only. node_modules and .next are produced on the instance, and
# polaris-site/ is the old static export, which has nothing to do with this
# deployment path.
log "Syncing source to $APP_DIR"
rsync -az --delete \
  -e "ssh ${SSH_OPTS[*]}" \
  --exclude '.git' \
  --exclude 'node_modules' \
  --exclude '.next' \
  --exclude 'out' \
  --exclude 'polaris-site' \
  --exclude 'deploy/cpanel' \
  --exclude '.env*' \
  --exclude '.DS_Store' \
  --exclude 'docs' \
  --exclude '*.zip' \
  ./ "$SSH_USER@$HOST:$APP_DIR/"

# --------------------------------------------------------------------- env file
# Secrets are never committed, so seed the server's copy from .env.local the
# first time and leave it alone afterwards.
if "${SSH[@]}" "[ ! -f $APP_DIR/.env.production ]"; then
  if [ -f .env.local ]; then
    log "Seeding .env.production from your .env.local"
    scp "${SSH_OPTS[@]}" .env.local "$SSH_USER@$HOST:$APP_DIR/.env.production"
  else
    log "No .env.local here — seeding .env.production from .env.example"
    scp "${SSH_OPTS[@]}" .env.example "$SSH_USER@$HOST:$APP_DIR/.env.production"
    echo "!! RESEND_API_KEY is blank: the contact form will not send mail until you fill it in."
  fi
  "${SSH[@]}" "chmod 600 $APP_DIR/.env.production"
else
  log "Keeping existing .env.production on the instance"
fi

# ----------------------------------------------------------- install systemd
log "Installing systemd unit"
scp "${SSH_OPTS[@]}" deploy/ec2/polaris.service "$SSH_USER@$HOST:/tmp/polaris.service"
"${SSH[@]}" 'sudo mv /tmp/polaris.service /etc/systemd/system/polaris.service && sudo systemctl daemon-reload && sudo systemctl enable polaris'

# ------------------------------------------------------------------ build
if [ "${SKIP_BUILD:-}" != "1" ]; then
  log "Installing dependencies and building on the instance (this takes a few minutes)"
  # devDependencies are required: the build needs typescript and tailwind.
  "${SSH[@]}" "cd $APP_DIR && npm ci --no-audit --no-fund && npm run build"

  # The root volume is only 6.7 GB and node_modules alone is 650 MB, so the npm
  # cache (which reached 168 MB after one install) is not affordable here. It is
  # pure cache — clearing it only costs time on the next deploy.
  "${SSH[@]}" 'npm cache clean --force 2>/dev/null; sudo apt-get clean' || true
fi

# Fail loudly before the disk fills rather than after a confusing build error.
avail_mb="$("${SSH[@]}" "df -Pm / | tail -1 | awk '{print \$4}'")"
echo "Disk free after build: ${avail_mb} MB"
if [ "${avail_mb:-0}" -lt 400 ]; then
  echo "!! WARNING: under 400 MB free on /. The next 'npm ci && next build' may fail."
  echo "   Grow the EBS volume (EC2 > Volumes > Modify) — 16 GB costs ~\$0.85/mo more."
fi

# The service runs as `polaris`, which must own .next (it writes to .next/cache
# at runtime) as well as read the sources.
log "Fixing ownership"
"${SSH[@]}" "sudo chown -R polaris:polaris $APP_DIR"

# ------------------------------------------------------------------- restart
log "Restarting app"
"${SSH[@]}" 'sudo systemctl restart polaris && sleep 4 && sudo systemctl is-active polaris'

# ------------------------------------------------------------ nginx (phase 1)
# Only installs the HTTP config if no config is present yet, so that re-running
# deploy.sh after TLS is set up does not knock the site back to plain HTTP.
if "${SSH[@]}" '[ ! -f /etc/nginx/conf.d/polaris.conf ]'; then
  log "Installing nginx HTTP config (phase 1)"
  scp "${SSH_OPTS[@]}" deploy/ec2/nginx-http.conf "$SSH_USER@$HOST:/tmp/polaris.conf"
  "${SSH[@]}" 'sudo mkdir -p /var/www/certbot && sudo mv /tmp/polaris.conf /etc/nginx/conf.d/polaris.conf && sudo nginx -t && sudo systemctl reload nginx'
else
  log "nginx config already installed, leaving it alone"
fi

# -------------------------------------------------------------------- verify
log "Verifying"
"${SSH[@]}" 'curl -sS -o /dev/null -w "local node: %{http_code}\n" http://127.0.0.1:3000/ || true'
curl -sS -o /dev/null -w "via nginx: %{http_code}\n" -m 20 \
  -H 'Host: www.polarisaviation.in' "http://$HOST/" || true

cat <<EOF

Deployed. Reachable now at  http://$HOST/

Next: point DNS at $HOST, then enable TLS (see deploy/ec2/README.md).
EOF
