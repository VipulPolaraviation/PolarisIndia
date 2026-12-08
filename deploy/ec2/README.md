# EC2 deployment

Runs the site as a real Next.js Node server (not the static export in
`deploy/cpanel/`), so `/api/contact` and `next/image` both work.

```
nginx :80/:443  ──▶  next start on 127.0.0.1:3000  (systemd unit `polaris`)
     │
     └─ serves /_next/static, /images, /icons, /logo straight off disk
```

Canonical host is **https://www.polarisaviation.in**, matching
`siteConfig.url` in `src/config/site.ts`. The apex 301s to www.

## One-time setup

**0. Security group.** In the EC2 console, the instance's security group needs
inbound: `22` from your IP, `80` and `443` from `0.0.0.0/0`. Nothing below works
without this, and a hung SSH is the symptom.

**1. Bootstrap the instance** — Node 22, nginx, certbot, swap, app user:

```bash
KEY=~/Downloads/polarisAviation.pem
HOST=<public-ip>
scp -i $KEY deploy/ec2/bootstrap.sh ubuntu@$HOST:~     # or ec2-user@
ssh -i $KEY ubuntu@$HOST 'bash ~/bootstrap.sh'
```

**2. Deploy.** Syncs source, installs deps, builds on the box, starts systemd,
installs the HTTP-only nginx config:

```bash
HOST=$HOST ./deploy/ec2/deploy.sh
```

Verify before touching DNS — this is the whole point of the two-phase split:

```bash
curl -I -H 'Host: www.polarisaviation.in' http://$HOST/
```

**3. Fill in the Resend key** so the contact form sends mail:

```bash
ssh -i $KEY ubuntu@$HOST 'sudo nano /var/www/polaris/.env.production'
ssh -i $KEY ubuntu@$HOST 'sudo systemctl restart polaris'
```

**4. Point DNS.** `polarisaviation.in` is on **Cloudflare**
(`hans.ns` / `kia.ns.cloudflare.com`), currently aimed at the old Unified Layer
cPanel host `208.91.199.108`. In the Cloudflare DNS panel:

| Type | Name  | Content       | Proxy        |
| ---- | ----- | ------------- | ------------ |
| A    | `@`   | `<public-ip>` | DNS only     |
| A    | `www` | `<public-ip>` | DNS only     |

Delete the old `208.91.199.108` records. **Proxy must be "DNS only" (grey
cloud)** or certbot's HTTP-01 challenge fails — Cloudflare would answer the
challenge itself. You can turn the orange cloud back on after TLS works, but
then set SSL mode to **Full (Strict)**.

> ### ⚠️ This instance uses a dynamic public IP
>
> We deliberately chose **not** to allocate an Elastic IP, so the address
> `3.108.52.17` is not pinned to the instance.
>
> **If you ever stop and start `polaris-aviation`, it comes back on a different
> public IP and the site goes dark** — Cloudflare will still be pointing at the
> old address. There is no error message and nothing in the logs; the domain
> just stops resolving to anything that answers.
>
> Recovery: read the new Public IPv4 in the EC2 console, update both A records
> in Cloudflare, then re-run `enable-tls.sh` if the cert needs reissuing.
> Rebooting (as opposed to stop/start) keeps the IP.
>
> To remove this footgun later: allocate an Elastic IP, associate it with the
> instance, and update the two A records one final time. It costs nothing extra
> while attached, since AWS bills all public IPv4 at ~$3.65/mo regardless.

**5. Enable TLS**, once `dig +short www.polarisaviation.in` returns the
instance IP:

```bash
HOST=$HOST ./deploy/ec2/enable-tls.sh
```

## Routine deploys

```bash
HOST=<public-ip> ./deploy/ec2/deploy.sh
```

Idempotent, and won't downgrade nginx back to the HTTP config once TLS is in
place. `SKIP_BUILD=1` pushes files and restarts without rebuilding.

## Operating it

```bash
sudo systemctl status polaris
sudo journalctl -u polaris -f           # app logs
sudo journalctl -u polaris -n 100
sudo tail -f /var/log/nginx/error.log
sudo nginx -t && sudo systemctl reload nginx
sudo certbot certificates               # expiry dates
```

## Known trip hazards

- **`next build` gets OOM-killed** on a 1 GB t2/t3.micro. `bootstrap.sh` adds a
  2 GB swapfile for this; if the build still dies, check `free -h`.
- **Don't build on your Mac and rsync `.next`.** macOS/arm64 `sharp` binaries
  don't run on Linux and `/_next/image` fails at runtime, not build time — so
  the hero images silently fall back to full-size PNGs. `deploy.sh` builds on
  the instance deliberately.
- **502 from nginx** means the Node process isn't up: `journalctl -u polaris -n 50`.
- **Certbot rate limit** is 5 failures per hostname per hour. `enable-tls.sh`
  gates on DNS to avoid burning attempts.
- Hero PNGs in `public/images/generated-heroes/` are 1.4–1.9 MB each. With
  `next/image` working they're served resized and in WebP; that only happens on
  this Node path, not the static export.
