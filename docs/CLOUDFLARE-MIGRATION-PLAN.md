# Plan — move DNS from Route 53 to Cloudflare

**Goal:** DNS served by a Cloudflare account you control, Route 53 hosted zone
deleted.

**Current:** Route 53 zone `Z079710435EMO6DB8GQO5`, 13 record sets, $0.50/month.

---

## 1. Cost

| Item | Now | After | Change |
| --- | --- | --- | --- |
| Route 53 hosted zone | $0.50/mo | — | **−$0.50** |
| Route 53 queries | $0.00 (ALIAS to AWS is free) | — | — |
| Cloudflare DNS (Free plan) | — | **$0.00** | unlimited records and queries |
| S3 storage + requests | ~$0.02 | ~$0.02 | — |
| CloudFront | $0.00 (free tier) | $0.00 | — |
| API Gateway | <$0.01 | <$0.01 | — |
| ACM certificate | $0.00 | $0.00 | — |
| **Total before GST** | **~$0.53** | **~$0.03** | |
| **Total inc. 18% GST** | **~$0.63 / ₹55** | **~$0.04 / ₹3** | **saves ~₹620/year** |

Cloudflare's Free plan covers everything needed here: unlimited DNS records,
unlimited queries, and CNAME flattening at the apex (which is what lets the bare
domain point at CloudFront).

Two billing notes:

- **AWS does not prorate hosted zones.** The current month is already charged
  whatever day the zone is deleted.
- Deleting the zone does **not** affect CloudFront, S3, Lambda or the
  certificate. Only DNS moves.

---

## 2. What changes and what does not

**Changes:** only which nameservers answer for `polarisaviation.in`.

**Unchanged:** the website, the S3 bucket, the CloudFront distribution, the
contact form, the ACM certificate, and mail on the old host. No redeploy needed.

---

## 3. Phases

Same two-phase safety pattern used for the Cloudflare → Route 53 move: build and
**verify** the new zone before touching nameservers, so the switch is a no-op.

### Phase 0 — fix `atlas` first (60 seconds, in Route 53)

`atlas.polarisaviation.in` is currently NXDOMAIN — it was missed when records
were copied out of the old Cloudflare account, because a zone cannot be
enumerated by querying it. The app is still alive on the old host (returns 302).

Add to Route 53 now: `atlas` → A → `208.91.199.108`.

Doing this first means atlas is working *before* the migration, so if anything
goes wrong later there is a known-good state to compare against. It gets copied
to Cloudflare in Phase 1 like every other record.

### Phase 1 — build the Cloudflare zone

1. Create a Cloudflare account (or use an existing one **you** control)
2. **Add a site** → `polarisaviation.in` → **Free** plan
3. Cloudflare auto-scans and imports what it can find. **Do not trust the
   scan** — it guesses record names the same way the previous copy did, which is
   exactly how `atlas` was lost. Check the imported list against §4 below and add
   anything missing.
4. Set every record to **DNS only (grey cloud)** — see §5.
5. Do **not** change nameservers yet.

### Phase 2 — verify before switching

Cloudflare shows the two nameservers assigned to your zone. Query them directly
and confirm all 12 records answer correctly, e.g.:

```bash
dig +short @<cloudflare-ns> polarisaviation.in A
dig +short @<cloudflare-ns> polarisaviation.in MX
dig +short @<cloudflare-ns> atlas.polarisaviation.in A
```

Every record in §4 must match before continuing. This is the step that makes the
nameserver change safe.

### Phase 3 — switch nameservers at BigRock

1. Log into **bigrock.in** → the domain → the **Name Servers** screen
2. **Replace** the four `awsdns` entries with the two Cloudflare ones
3. Save

> **Use the values Cloudflare's dashboard shows you.** Cloudflare assigns a
> specific pair per account (e.g. two names from its pool). Do not type values
> from any document, including this one — that is what caused the previous
> outage.

> **Never list both providers at once.** Delegation is not a fallback chain: a
> resolver picks one nameserver at random and trusts it. Mixed nameservers make
> the site and email answer differently per visitor.

Propagation: the `.in` registry publishes delegations with a 900-second TTL, so
expect 15–45 minutes. During the switch both Route 53 and Cloudflare are serving
identical records, so there is no outage window.

### Phase 4 — verify, then delete the Route 53 zone

1. Confirm `https://www.polarisaviation.in`, the apex redirect, the contact form,
   `atlas`, and mail all work
2. Confirm `dig polarisaviation.in NS` returns the Cloudflare pair
3. **Wait at least 48 hours** — old delegations linger in some resolvers
4. Then delete the Route 53 zone to stop the $0.50/month

Deleting earlier is the only genuinely risky step: any resolver still using the
AWS nameservers would get failures. Waiting costs at most $0.50.

---

## 4. Records to create in Cloudflare

Twelve records. The Route 53 `NS` and `SOA` records are **not** copied —
Cloudflare creates its own.

| Type | Name | Content | Proxy | Purpose |
| --- | --- | --- | --- | --- |
| CNAME | `@` | `d2aav527ml2kdq.cloudfront.net` | **DNS only** | website (Cloudflare flattens the apex) |
| CNAME | `www` | `d2aav527ml2kdq.cloudfront.net` | **DNS only** | website, canonical host |
| A | `atlas` | `208.91.199.108` | **DNS only** | the other project — **currently missing** |
| A | `mail` | `208.91.199.108` | **DNS only** | **mail server** |
| A | `webmail` | `208.91.199.108` | **DNS only** | webmail UI |
| A | `cpanel` | `208.91.199.108` | **DNS only** | old hosting panel |
| A | `ftp` | `208.91.199.108` | **DNS only** | old hosting FTP |
| A | `autodiscover` | `208.91.199.108` | **DNS only** | mail client autoconfig |
| MX | `@` | `mail.polarisaviation.in` priority `0` | n/a | **mail delivery** |
| TXT | `@` | `v=spf1 a mx include:webhostbox.net ~all` | n/a | SPF |
| CNAME | `_2e4ea4b60b87256af13847e100aec016` | `_5eeffc4f1af029bfb98641f7b0618bbc.jkddzztszm.acm-validations.aws` | **DNS only** | **certificate renewal** |
| CNAME | `_5780169f2d1098ab9ffe2eefc4210323.www` | `_399163e66b415119debd813b6293801f.jkddzztszm.acm-validations.aws` | **DNS only** | **certificate renewal** |

### The two `_`-prefixed records are not optional

They are how ACM proves you still own the domain. Miss them and the certificate
**fails to auto-renew roughly 10 months from now**, at which point HTTPS breaks
on the live site with no warning beforehand. They are the single easiest thing
to skip and the most expensive to skip.

On Route 53 the apex uses an `A` (ALIAS) record. Cloudflare has no ALIAS type —
use a **CNAME at `@`**; Cloudflare flattens it automatically, which is
equivalent and allowed.

---

## 5. Keep the proxy off (grey cloud)

Cloudflare's orange cloud puts Cloudflare's CDN *in front of* CloudFront. That
means two CDNs in series, which:

- caches twice, so a deploy needs purging in two places
- hides the real visitor IP from CloudFront logs
- requires SSL mode **Full (Strict)** or TLS breaks
- adds a network hop for no benefit — CloudFront already serves from Indian edges

CloudFront is already the CDN. Cloudflare's job here is DNS only.

---

## 6. Rollback

Until the Route 53 zone is deleted, rollback is: set the nameservers at BigRock
back to the four `awsdns` values. Both zones hold identical records, so either
provider serves the site correctly. This is why Phase 4 waits 48 hours.

Current AWS nameservers, for reference:

```
ns-223.awsdns-27.com
ns-1776.awsdns-30.co.uk
ns-693.awsdns-22.net
ns-1415.awsdns-48.org
```

---

## 7. Who does what

| Step | Who | Why |
| --- | --- | --- |
| Phase 0 — add `atlas` in Route 53 | automated | AWS credentials available |
| Phase 1 — create account, add zone | **you** | no Cloudflare credentials available |
| Phase 1 — enter the 12 records | you, **or** automated with a Cloudflare API token | a token scoped to `Zone:DNS:Edit` lets this be scripted and verified |
| Phase 2 — verify against Cloudflare NS | automated | read-only DNS queries |
| Phase 3 — nameservers at BigRock | **you** | registrar access |
| Phase 4 — verify, delete Route 53 zone | automated | AWS credentials available |

Supplying a Cloudflare API token (My Profile → API Tokens → Create Token → *Edit
zone DNS* → Zone Resources: `polarisaviation.in`) removes the hand-entry step,
which is where the last two DNS incidents originated. Without it, §4 must be
typed by hand and then verified in Phase 2.

---

## 8. Honest assessment

This saves **₹620/year** and returns DNS control to an account you own.

It also costs a nameserver change with its propagation window, and 12 records
re-entered by hand unless a token is supplied. Both previous DNS incidents in
this project came from hand-copying records and hand-typing nameservers.

If the $0.50/month is the motivation, it is a thin margin for that risk. If
owning the DNS account is the motivation, it is worth doing — and Phase 2's
verify-before-switch step is what keeps it safe.
