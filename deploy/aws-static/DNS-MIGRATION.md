# Moving DNS to Route 53

Takes `polarisaviation.in` off the Cloudflare account nobody can log into, and
onto Route 53 in AWS account `619240106472` — where the deploy scripts can
manage it directly.

**Why:** every DNS change so far has been blocked on Cloudflare access. Once the
nameservers point at Route 53, DNS is in the same account as the site and no
third party is in the loop.

**Cost:** $0.50/month for the hosted zone. Queries answered by an ALIAS record
pointing at CloudFront are **free** — AWS does not charge for alias queries to
its own resources. So $0.50/month total, ~₹45.

## Never run both providers' nameservers at once

Do not add the Route 53 nameservers *alongside* the Cloudflare ones. Delegation
is not a fallback chain: a resolver picks one nameserver from the set at random
and treats its answer as authoritative. With both listed, roughly a third of
visitors would be told the apex is `208.91.199.108` (the old host, which returns
403) and the rest would get CloudFront — intermittently, per resolver, for hours
at a time as caches expire. It also makes ACM validation flap, because AWS may
ask the nameserver that does not have the validation record.

Replace the nameservers, never append to them. The safety net comes from the two
phases below instead.

## Order matters — two phases

The zone is built as an **exact copy** of the current setup first, and the
nameserver switch is verified as a no-op before anything is repointed. This
separates "did we copy all 8 records correctly?" from "does the site move
cleanly?", so the two cannot fail together, and the copy is proved while the old
host is still serving.

```
Phase 1 — move the provider, change nothing
  1. Admin pastes iam-policy.json         (2 min, one time)
  2. I build the Route 53 zone as an exact copy of today's records,
     including @ and www still on 208.91.199.108
  3. I verify by querying the Route 53 nameservers directly
  4. You change nameservers at BigRock    (5 min)  <- only step needing you
  5. Propagation                          (1-4 h, up to 48 h)
  6. I confirm the site and email behave exactly as before

Phase 2 — repoint the site
  7. I request the ACM certificate and add its validation records
  8. I attach the certificate to CloudFront
  9. I switch @ and www to ALIAS -> CloudFront   (~60 s to take effect)
```

Step 9 is one API call against a 60-second TTL, so Phase 2 is reversible in
about a minute — unlike a nameserver change, which takes hours to walk back.

## Step 4 — BigRock, in detail

This is the only step that needs the registrar login. BigRock is the retail
brand of Endurance/Newfold, the registrar on the whois record.

1. Go to **bigrock.in** and log in with the account that owns the domain
2. Find the domain list — usually **My Orders**, **Manage Orders**, or
   **Domain Registration** in the left menu
3. Click **polarisaviation.in**
4. Look for **Name Servers** (sometimes under *DNS Management* or
   *Nameservers*). This is NOT the same as "Manage DNS" — you want the screen
   that lists `hans.ns.cloudflare.com` and `kia.ns.cloudflare.com`
5. **Replace both** Cloudflare entries with the four Route 53 nameservers for
   this zone. All four, exactly as given.

   > ### ⚠️ Use the real values, not an example
   >
   > An earlier version of this file printed sample nameservers
   > (`ns-123.awsdns-12.com` and friends) to show the format. They were pasted
   > into BigRock verbatim, which delegated the domain to nameservers that do
   > not answer — a live outage of the website *and* company email once the old
   > delegation fell out of resolver caches.
   >
   > No examples appear here any more. Get the four values from:
   >
   > ```
   > aws route53 get-hosted-zone --id Z079710435EMO6DB8GQO5 \
   >   --query 'DelegationSet.NameServers' --output text
   > ```
   >
   > Real AWS nameservers have irregular numbers (`ns-1776`, `ns-693`). Round,
   > tidy numbers are a sign you are looking at documentation, not your zone.
   > The mixed `.com/.net/.org/.co.uk` suffixes are genuine and deliberate on
   > AWS's part — do not "correct" them.
6. Save (**Update Name Servers** or similar)

Notes:

- BigRock's panel changes layout periodically. If the labels differ, look for
  anything naming the current Cloudflare nameservers — that is the right screen.
- If the domain shows a **transfer lock** / **theft protection**, that does not
  block nameserver changes. Leave it on.
- You may be offered "Use BigRock nameservers" as a preset. Do **not** pick it —
  BigRock's DNS cannot point an apex domain at CloudFront (no ALIAS support),
  which is the whole reason we are using Route 53.

## What gets recreated in the zone

All eight existing records, so nothing breaks. The two marked **changed** are
the point of the exercise; the rest are copied verbatim.

| Name | Type | Phase 1 value | Phase 2 value |
| ---- | ---- | ------------- | ------------- |
| `@` | A | `208.91.199.108` (unchanged) | **ALIAS → CloudFront** |
| `www` | A | `208.91.199.108` | **ALIAS → CloudFront** |
| `mail` | A | `208.91.199.108` | same — **email, do not touch** |
| `autodiscover` | A | `208.91.199.108` | same — email client autoconfig |
| `@` | MX | `0 mail.polarisaviation.in` | same — **email, do not touch** |
| `@` | TXT | `v=spf1 a mx include:webhostbox.net ~all` | same — email SPF |
| `webmail` | A | `208.91.199.108` | same |
| `cpanel` | A | `208.91.199.108` | same |
| `ftp` | A | `208.91.199.108` | same |

Only the top two rows ever change, and only in Phase 2. Everything else is a
verbatim copy of what Cloudflare serves today, which is what makes the
nameserver switch a no-op.

`www`, `webmail`, `cpanel` and `ftp` are CNAMEs to `@` in Cloudflare today. They
become explicit A records here so that moving `@` in Phase 2 cannot drag
webmail, cPanel or FTP along with it.

Phase 2 uses ALIAS records for `@` and `www` rather than CNAMEs: ALIAS works at
the apex (a plain CNAME cannot) and AWS does not bill queries for aliases that
point at its own resources.

`webmail`, `cpanel` and `ftp` are currently CNAMEs pointing at `@`. Since `@` is
moving to CloudFront, they are converted to A records on the old host — without
this they would follow the apex and break.

Route 53 ALIAS records are used for `@` and `www` rather than CNAMEs. ALIAS
works at the apex (a plain CNAME cannot) and its queries are not billed.

## Rollback

If anything goes wrong, set the nameservers at BigRock back to
`hans.ns.cloudflare.com` and `kia.ns.cloudflare.com`. The Cloudflare zone is not
deleted by any of this, so the old configuration is still there and takes effect
again once propagation completes.

## After this

DNS is managed from AWS, so the remaining work needs nobody outside this
account: the ACM certificate validation records, attaching the certificate, and
the apex→www redirect all become ordinary deploy steps.
