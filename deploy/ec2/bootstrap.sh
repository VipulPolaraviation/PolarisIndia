#!/usr/bin/env bash
#
# Run ONCE on a fresh EC2 instance, as the default SSH user (sudo available).
#
#   scp -i ~/Downloads/polarisAviation.pem deploy/ec2/bootstrap.sh USER@HOST:~
#   ssh -i ~/Downloads/polarisAviation.pem USER@HOST 'bash ~/bootstrap.sh'
#
# Installs Node 22, nginx and certbot, adds swap so `next build` survives on a
# 1 GB free-tier instance, and creates the app user + directories. Idempotent:
# safe to re-run.

set -euo pipefail

APP_USER=polaris
APP_DIR=/var/www/polaris

log() { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }

# ---------------------------------------------------------------- package mgr
# Ubuntu/Debian use apt; Amazon Linux 2023 uses dnf. Detect rather than assume,
# because the AMI behind a "just created an instance" varies.
if command -v apt-get >/dev/null 2>&1; then
  PKG=apt
elif command -v dnf >/dev/null 2>&1; then
  PKG=dnf
else
  echo "Unsupported OS: no apt-get or dnf found." >&2
  exit 1
fi
log "Package manager: $PKG"

# -------------------------------------------------------------------- swapfile
# `next build` (Next 16 + Tailwind 4) peaks well above the 1 GB of a t2/t3.micro
# and gets OOM-killed with no useful error. 2 GB of swap is the cheap fix.
if [ ! -f /swapfile ]; then
  log "Creating 2 GB swapfile"
  sudo fallocate -l 2G /swapfile || sudo dd if=/dev/zero of=/swapfile bs=1M count=2048
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
else
  log "Swapfile already present, skipping"
fi

# --------------------------------------------------------------------- Node 20+
# Next 16 requires Node >= 20.
#
# Prefer the distro package when it is new enough: Ubuntu 26.04 "resolute" ships
# Node 22, and NodeSource has no repo for that codename yet — adding one would
# leave a broken apt source behind. Only fall back to NodeSource on older
# releases where the distro Node really is too old (24.04 ships 18).
node_major() { node -v 2>/dev/null | cut -c2- | cut -d. -f1; }

if [ -n "$(node_major)" ] && [ "$(node_major)" -ge 20 ]; then
  log "Node $(node -v) already installed"
else
  if [ "$PKG" = apt ]; then
    sudo apt-get update -y
    # Candidate major version in the distro repos, e.g. "22" from "22.22.1+dfsg...".
    cand="$(apt-cache policy nodejs 2>/dev/null | awk '/Candidate:/ {print $2}' | cut -d. -f1)"
    if [ -n "$cand" ] && [ "$cand" -ge 20 ] 2>/dev/null; then
      log "Installing Node $cand from the Ubuntu repos"
      sudo apt-get install -y nodejs npm
    else
      log "Distro Node too old (candidate: ${cand:-none}); using NodeSource 22"
      curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
      sudo apt-get install -y nodejs
    fi
  else
    log "Installing Node 22 from dnf"
    sudo dnf install -y nodejs22 nodejs22-npm
    sudo alternatives --install /usr/bin/node node /usr/bin/node-22 90 || true
    sudo alternatives --install /usr/bin/npm npm /usr/bin/npm-22 90 || true
  fi
fi

[ -n "$(node_major)" ] && [ "$(node_major)" -ge 20 ] \
  || { echo "Node >= 20 required, got '$(node -v 2>/dev/null || echo none)'" >&2; exit 1; }

# ------------------------------------------------------------ nginx + certbot
log "Installing nginx, certbot, git, rsync"
if [ "$PKG" = apt ]; then
  sudo apt-get update -y
  sudo apt-get install -y nginx certbot python3-certbot-nginx git rsync
else
  sudo dnf install -y nginx certbot python3-certbot-nginx git rsync
fi

# ----------------------------------------------------------- user + app dirs
if ! id "$APP_USER" >/dev/null 2>&1; then
  log "Creating system user $APP_USER"
  sudo useradd --system --create-home --shell /usr/sbin/nologin "$APP_USER" 2>/dev/null \
    || sudo useradd --system --create-home --shell /sbin/nologin "$APP_USER"
fi

log "Preparing $APP_DIR"
sudo mkdir -p "$APP_DIR"
# The deploy rsyncs in as the SSH user, so it needs write access; nginx and the
# app service read from here as $APP_USER.
sudo chown -R "$USER:$APP_USER" "$APP_DIR"
sudo chmod -R 2775 "$APP_DIR"

# nginx must be able to traverse into the release dir to serve static files.
sudo usermod -aG "$APP_USER" nginx 2>/dev/null || sudo usermod -aG "$APP_USER" www-data 2>/dev/null || true

# --------------------------------------------------------- disable default site
# Both distros ship a placeholder server block on :80 that would otherwise win
# the default_server race against ours.
sudo rm -f /etc/nginx/sites-enabled/default
if [ -f /etc/nginx/conf.d/default.conf ]; then
  sudo mv /etc/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf.disabled
fi

sudo systemctl enable --now nginx

log "Bootstrap complete"
echo "Node:  $(node -v)"
echo "npm:   $(npm -v)"
echo "nginx: $(nginx -v 2>&1)"
echo "swap:  $(free -h | awk '/Swap/ {print $2}')"
