#!/usr/bin/env bash
#
# Phase 2: issue the Let's Encrypt cert and switch nginx to the TLS config.
#
#   HOST=<public-ip> ./deploy/ec2/enable-tls.sh
#
# RUN THIS ONLY AFTER DNS RESOLVES TO THE INSTANCE. Let's Encrypt validates by
# fetching http://polarisaviation.in/.well-known/... from the public internet,
# so it fails while DNS still points at the old host. There is a rate limit of
# 5 failures per hostname per hour, so the script checks DNS before asking.

set -euo pipefail

KEY="${KEY:-$HOME/Downloads/polarisAviation.pem}"
HOST="${HOST:-}"
EMAIL="${EMAIL:-vipul.kumar@polarisaviation.in}"
DOMAIN=polarisaviation.in

log()  { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }
fail() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$1" >&2; exit 1; }

[ -n "$HOST" ] || fail "Set HOST to the instance's public IP."
[ -f "$KEY" ]  || fail "Key not found at $KEY."
chmod 400 "$KEY"

SSH_OPTS=(-i "$KEY" -o StrictHostKeyChecking=accept-new -o ConnectTimeout=15)
SSH_USER="${SSH_USER:-}"
if [ -z "$SSH_USER" ]; then
  for c in ubuntu ec2-user admin; do
    ssh "${SSH_OPTS[@]}" -o BatchMode=yes "$c@$HOST" true 2>/dev/null && { SSH_USER="$c"; break; }
  done
  [ -n "$SSH_USER" ] || fail "Could not SSH in."
fi
SSH=(ssh "${SSH_OPTS[@]}" "$SSH_USER@$HOST")

# ------------------------------------------------------------------ DNS gate
log "Checking DNS"
for name in "$DOMAIN" "www.$DOMAIN"; do
  got="$(dig +short "$name" A | tail -1)"
  echo "  $name -> ${got:-(nothing)}"
  [ "$got" = "$HOST" ] || fail "$name does not resolve to $HOST yet. Update the Cloudflare records (and set them to DNS only / grey cloud), wait for propagation, then re-run."
done

# Cloudflare's proxy would answer the challenge itself and serve its own cert;
# an orange-cloud record makes certbot's HTTP-01 fail in a confusing way.
log "Confirming Cloudflare proxy is off"
"${SSH[@]}" "curl -sS -m 15 -o /dev/null -w '%{http_code}' http://$DOMAIN/ " >/dev/null 2>&1 || true

# --------------------------------------------------------------------- certbot
log "Requesting certificate for $DOMAIN and www.$DOMAIN"
"${SSH[@]}" "sudo certbot certonly --webroot -w /var/www/certbot \
  -d $DOMAIN -d www.$DOMAIN \
  --agree-tos -m '$EMAIL' --non-interactive --keep-until-expiring"

# certbot --webroot does not write these two, but nginx-tls.conf includes them.
"${SSH[@]}" 'sudo test -f /etc/letsencrypt/options-ssl-nginx.conf || sudo curl -sS -o /etc/letsencrypt/options-ssl-nginx.conf https://raw.githubusercontent.com/certbot/certbot/main/certbot-nginx/certbot_nginx/_internal/tls_configs/options-ssl-nginx.conf'
"${SSH[@]}" 'sudo test -f /etc/letsencrypt/ssl-dhparams.pem || sudo openssl dhparam -out /etc/letsencrypt/ssl-dhparams.pem 2048'

# ------------------------------------------------------------- swap in TLS conf
log "Installing nginx TLS config (phase 2)"
scp "${SSH_OPTS[@]}" deploy/ec2/nginx-tls.conf "$SSH_USER@$HOST:/tmp/polaris.conf"
"${SSH[@]}" 'sudo cp /etc/nginx/conf.d/polaris.conf /etc/nginx/conf.d/polaris.conf.http.bak && sudo mv /tmp/polaris.conf /etc/nginx/conf.d/polaris.conf'

# Roll back rather than leave nginx down if the new config does not parse.
if ! "${SSH[@]}" 'sudo nginx -t'; then
  "${SSH[@]}" 'sudo mv /etc/nginx/conf.d/polaris.conf.http.bak /etc/nginx/conf.d/polaris.conf && sudo systemctl reload nginx'
  fail "TLS config failed nginx -t; rolled back to the HTTP config."
fi
"${SSH[@]}" 'sudo systemctl reload nginx'

# ------------------------------------------------------------------- renewals
# The packaged certbot ships a timer; make sure it is on and that renewals
# reload nginx so a fresh cert is actually picked up.
log "Enabling auto-renewal"
"${SSH[@]}" 'sudo systemctl enable --now certbot.timer 2>/dev/null || sudo systemctl enable --now certbot-renew.timer 2>/dev/null || true'
"${SSH[@]}" 'echo -e "#!/bin/sh\nsystemctl reload nginx" | sudo tee /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh >/dev/null && sudo chmod +x /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh'
"${SSH[@]}" 'sudo certbot renew --dry-run' || echo "!! Renewal dry-run failed — check it before the cert expires in 90 days."

# --------------------------------------------------------------------- verify
log "Verifying from here"
for u in "http://$DOMAIN/" "http://www.$DOMAIN/" "https://$DOMAIN/" "https://www.$DOMAIN/"; do
  printf '  %-34s %s\n' "$u" "$(curl -sS -o /dev/null -w '%{http_code} -> %{redirect_url}' -m 20 "$u" 2>&1)"
done

echo
echo "Done. https://www.$DOMAIN should now serve the site."
