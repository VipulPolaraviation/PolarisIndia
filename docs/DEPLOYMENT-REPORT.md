# Deployment report — polarisaviation.in

**Date:** 9–10 September 2026
**AWS account:** `619240106472`
**Primary region:** `ap-south-1` (Mumbai)
**Live site:** <https://www.polarisaviation.in>

---

## 1. Outcome

The site moved from a single EC2 virtual machine to a static CDN deployment, and
DNS moved from an inaccessible Cloudflare account to Route 53 in the same AWS
account as the site.

| | Before | After |
| --- | --- | --- |
| Hosting | EC2 `t3.micro` running `next start` behind nginx | S3 + CloudFront (static), Lambda for the form |
| DNS | Cloudflare (no one had the login) | Route 53, `Z079710435EMO6DB8GQO5` |
| TLS | none (never issued) | ACM certificate, TLS 1.2+ minimum |
| Custom domain | not working (403 from old host) | `www.polarisaviation.in`, apex 301s to www |
| Contact form | worked on EC2 | works via API Gateway → Lambda |
| Hero images | 1.4–2.0 MB PNG each | 29–74 KB WebP each |
| **Monthly cost** | **~$14.82 (₹1,300)** | **~$0.63 (₹55)** |

Annual saving: roughly **$170 / ₹15,000**.

---

## 2. What the site owner did

Every step below needed a human; nothing else did.

| # | Action | Why it was needed |
| --- | --- | --- |
| 1 | Created the EC2 instance `polaris-aviation` and shared `polarisAviation.pem` | Starting point for the session |
| 2 | Opened inbound **80** and **443** in the security group | Only port 22 was open, so nginx was unreachable |
| 3 | Had an AWS administrator attach the `PolarisDeployment` IAM policy to user `vipul` | `vipul` could not create CloudFormation, S3, CloudFront, Lambda or IAM resources |
| 4 | Created an access key for `vipul` and ran `aws configure` | Console access cannot upload 172 files or push Lambda code |
| 5 | Had the policy extended with `apigateway:*`, `acm:*`, `route53:*` | Needed for the contact form, the certificate and DNS |
| 6 | Changed the domain's nameservers at BigRock (twice — see §6.4) | Registrar is the only place nameservers can be set |
| 7 | Terminated the EC2 instance | Stops the ~₹1,300/month charge |

Not needed again: the AWS admin device, BigRock (until domain renewal in **June
2030**), and the Cloudflare account.

---

## 3. AWS resources created

All in CloudFormation stack **`polaris-aviation`** (`ap-south-1`), except the
certificate, which CloudFront requires to be in `us-east-1`.

| Type | Logical ID | Notes |
| --- | --- | --- |
| `AWS::S3::Bucket` | `SiteBucket` | `polaris-aviation-site-619240106472` — private, no public access, `DeletionPolicy: Retain` |
| `AWS::S3::BucketPolicy` | `SiteBucketPolicy` | Grants read only to this distribution |
| `AWS::CloudFront::Distribution` | `Distribution` | `E3MGYE7ZEQ924K` → `d2aav527ml2kdq.cloudfront.net` |
| `AWS::CloudFront::OriginAccessControl` | `S3OriginAccessControl` | Bucket reachable only through CloudFront |
| `AWS::CloudFront::Function` | `UrlRewriteFunction` | Clean URLs + apex→www redirect |
| `AWS::CloudFront::ResponseHeadersPolicy` | `SecurityHeadersPolicy` | HSTS, nosniff, SAMEORIGIN, referrer-policy |
| `AWS::Lambda::Function` | `ContactFunction` | `polaris-aviation-contact`, `nodejs22.x`, 256 MB |
| `AWS::IAM::Role` | `ContactFunctionRole` | CloudWatch Logs only |
| `AWS::ApiGatewayV2::Api` | `ContactApi` | `osio5dd3q7`, HTTP API |
| `AWS::ApiGatewayV2::Integration` | `ContactApiIntegration` | `AWS_PROXY`, payload format 2.0 |
| `AWS::ApiGatewayV2::Route` | `ContactApiRoute` | `ANY /{proxy+}` |
| `AWS::ApiGatewayV2::Stage` | `ContactApiStage` | `$default`, auto-deploy |
| `AWS::Lambda::Permission` | `ContactApiPermission` | Lets API Gateway invoke the function |

Outside the stack:

- **Route 53 hosted zone** `Z079710435EMO6DB8GQO5` — 13 record sets
- **ACM certificate** `arn:aws:acm:us-east-1:619240106472:certificate/4abcc529-7799-4424-be86-f9a9efae1d02`
  covering `polarisaviation.in` and `www.polarisaviation.in`

### Architecture

```
Visitor
  │
  ├─ https://polarisaviation.in ──301──▶ https://www.polarisaviation.in
  │
  ▼
CloudFront  (ACM cert, TLS 1.2+, PriceClass_200 incl. Indian edges)
  │
  ├── /*             ──▶ S3 bucket (private, OAC)
  │                      + CloudFront Function rewrites /about-us → /about-us.html
  │
  └── /api/contact   ──▶ API Gateway HTTP API ──▶ Lambda ──▶ Resend
                         (CloudFront injects x-origin-secret;
                          the Lambda 403s without it)
```

---

## 4. Repository changes

### New files

| Path | Purpose |
| --- | --- |
| `deploy/aws-static/template.yaml` | CloudFormation template for the whole stack |
| `deploy/aws-static/create-stack.sh` | Creates/updates the stack (inline template — see §6.2) |
| `deploy/aws-static/deploy.sh` | Build → push Lambda → sync S3 with cache headers → invalidate → verify |
| `deploy/aws-static/cloudfront-function.js` | Readable copy of the CloudFront Function, with unit tests |
| `deploy/aws-static/iam-policy.json` | Least-privilege policy for the deploying user (967 chars) |
| `deploy/aws-static/iam-policy-full.json` | Fully-enumerated variant, for a managed policy |
| `deploy/aws-static/README.md` | Runbook for the S3 + CloudFront deployment |
| `deploy/aws-static/CONSOLE-RUNBOOK.md` | Console-only fallback, no CLI or access keys |
| `deploy/aws-static/DNS-MIGRATION.md` | Two-phase Cloudflare → Route 53 migration |
| `scripts/optimize-images.mjs` | Hero PNG → WebP, with a `--check` mode the build uses |
| `scripts/build-s3.mjs` | Static export tailored to S3 (no PHP, no `.htaccess`) |
| `scripts/build-lambda.mjs` | Bundles the contact handler with esbuild into a 71 KB zip |
| `scripts/build-console-bundle.mjs` | Packages everything for a console-only deploy |
| `lambda/contact/handler.ts` | Contact form as a Lambda, reusing the existing email code |
| `public/images/generated-heroes/*.webp` | 7 pre-optimised hero images |
| `deploy/ec2/*` | The EC2 deployment (superseded, kept for reference) |

### Modified files

| Path | Change |
| --- | --- |
| `src/config/site.ts` | `name: "Polaris India"` → `"Polaris Aviation"` |
| `src/config/hero-images.ts` | 7 hero paths `.png` → `.webp` |
| `next.config.ts` | Comment warning against setting `distDir` under `output: "export"` |
| `package.json` | Added `build:s3`, `build:lambda`, `images:optimize`, `deploy:aws`, `bundle:console`; added `esbuild` devDependency |
| `.gitignore` | Ignore `/dist/` and `/.api-parked/` |

> **Not part of this work.** `.claude/settings.json`, `deploy/cpanel/.htaccess`
> and `src/content/services/ato-gto.ts` were already modified before the session
> began, and `polaris-site/` is a pre-existing untracked build output. None were
> touched.

### The `name` change ripples further than the browser tab

`siteConfig.name` is the single source for six things, all of which were saying
"Polaris India" and now say "Polaris Aviation":

1. `<title>` — `Polaris Aviation — Forward, Always.`
2. Inner-page title template — `About Us | Polaris Aviation`
3. `og:site_name`
4. `og:title` and `twitter:title` (social share previews)
5. Logo `aria-label` (screen readers)
6. Enquiry email subject — `Re: your enquiry to Polaris Aviation`

---

## 5. Image optimisation

The seven generated hero images were the bulk of the payload.

| Image | Before | After | Saving |
| --- | --- | --- | --- |
| `achievements-hero` | 1686 KB | 61 KB | −96.4% |
| `ato-gto-hero` | 1565 KB | 44 KB | −97.2% |
| `cpl-atpl-hero` | 1698 KB | 60 KB | −96.5% |
| `freighter-operations-hero` | 1982 KB | 74 KB | −96.3% |
| `home-aviation-hero` | 1687 KB | 47 KB | −97.2% |
| `nsop-hero` | 1469 KB | 29 KB | −98.1% |
| `scheduled-operations-hero` | 1898 KB | 67 KB | −96.5% |
| **Total** | **11,985 KB** | **383 KB** | **−96.8%** |

The conversion happens at build time because the static export sets
`images: { unoptimized: true }` — `next/image` passes files straight through, so
whatever is referenced is exactly what visitors download. `scripts/build-s3.mjs`
runs `optimize-images.mjs --check` and refuses to build if a `.webp` is missing
or older than its `.png`, and strips the 11.7 MB of now-unreferenced PNGs from
the upload. Deployed site: **172 objects, 6.15 MB**.

---

## 6. Problems encountered

### 6.1 Security group blocked HTTP/HTTPS

nginx was listening on `:80` and `ufw` was inactive, but external connections
timed out — the security group allowed only port 22. Resolved by adding inbound
80 and 443.

### 6.2 `cloudformation:CreateUploadBucket` denied

The console's *Upload a template file* option stages the template in a bucket it
creates first, which `vipul` could not do. Resolved by passing the template
inline with `--template-body` (`create-stack.sh`), which never creates a staging
bucket. The template is ~13 KB against a 51,200-byte inline limit.

### 6.3 Contact form — two failed designs before the third worked

1. **Lambda function URL with `AuthType: AWS_IAM` behind CloudFront OAC.**
   Cannot work for a browser form. AWS documents that with PUT/POST to a
   function URL "your user must provide a signed payload to CloudFront — Lambda
   doesn't support unsigned payloads", i.e. the visitor's browser would have to
   SigV4-sign the request body. Every POST returned 403.
2. **Lambda function URL with `AuthType: NONE`** plus a public resource policy,
   configured exactly as the console produces it. Still refused. Proven not to
   be a misconfiguration by creating a throwaway function with a `NONE` URL and
   public permission — it returned the same 403. **Public Lambda function URLs
   are blocked account-wide** (most likely an Organization SCP; not confirmable,
   as the account cannot read `organizations:DescribeOrganization`). The
   throwaway function was deleted.
3. **API Gateway HTTP API.** Worked first attempt. Costs $1.00 per million
   requests with no perpetual free tier — a fraction of a cent at this volume,
   and the one deliberate exception to the otherwise-free design.

A contributing factor to the difficulty: the distribution maps `403 → /404.html`
so that missing S3 objects render the site's 404 page. That also disguised the
Lambda's 403 as an HTML 404, which made an auth failure look like a routing bug.

### 6.4 DNS outage — placeholder nameservers (~30 minutes)

`DNS-MIGRATION.md` originally printed **example** nameservers
(`ns-123.awsdns-12.com` and similar) to illustrate the format, without marking
them as fake. They were entered at BigRock verbatim, delegating the domain to
nameservers that do not answer. Once the old Cloudflare delegation expired from
resolver caches, the domain stopped resolving — website and email.

- Real nameservers were obtained by creating the hosted zone, and BigRock was
  corrected.
- The `.in` registry publishes delegations with a **900-second TTL**, so
  recovery took about 30 minutes.
- **No email was lost.** SMTP queues and retries for 3–5 days when MX cannot be
  resolved; queued mail delivered after recovery.
- `DNS-MIGRATION.md` now contains no example nameserver values at all, only the
  command to read the real ones, plus a note that genuine AWS nameservers have
  irregular numbers (`ns-1776`, `ns-693`) while tidy ones indicate documentation.

### 6.5 Static build failed after a Node build

`next build` writes a generated route list to `.next/dev/types/validator.ts`,
and `tsconfig.json` hardcodes that path in `include`. The static build parks
`src/app/api` (because `output: "export"` rejects POST handlers), so the stale
file referenced modules that no longer existed:

```
error TS2307: Cannot find module '../../../src/app/api/contact/route.js'
```

Only reproducible with a warm Turbopack cache, which is why it appeared late.
A first attempt to fix it with `distDir: ".next-static"` was **wrong** — under
`output: "export"` `distDir` is the *output* directory, so the exported HTML
landed there and `out/` was never created. The actual fix, in
`scripts/build-s3.mjs`, deletes `.next/types` and `.next/dev/types` before
building.

### 6.6 Smaller items

- **`aws configure` stored a truncated secret** — the access key ID line was
  missing entirely and the secret was 33 of 40 characters. Resolved by reading
  the values directly from the downloaded CSV with `aws configure set`.
- **AWS CLI v1 vs v2** — `deploy.sh` used `--no-cli-pager`, which is v2-only.
  Removed.
- **Ubuntu 26.04 has no NodeSource repo** — `bootstrap.sh` was changed to prefer
  the distro's Node (26.04 ships Node 22) and fall back to NodeSource only when
  the distro version is older than 20.
- **Next.js binds to all interfaces** — `-H/--hostname` has no environment
  variable equivalent (unlike `PORT`), so `Environment=HOSTNAME=` was silently
  ignored and `next-server` listened on `*:3000`. Fixed by passing `-H 127.0.0.1`
  as a flag in the systemd unit.
- **Inline IAM policy size limit** — the enumerated policy was 3,112
  non-whitespace characters against a 2,048 limit for an inline user policy.
  Compressed to 967 characters using service-level wildcards while keeping every
  resource restriction.

---

## 7. Timeline

| Time (UTC, 9 Sep) | Event |
| --- | --- |
| 08:44:13 | CloudFormation stack created |
| ~09:01 | Site content and Lambda code first deployed |
| 09:10 | Function URL switched to `AuthType: NONE` (second failed attempt) |
| ~10:50 | Public function URLs proven blocked account-wide |
| ~11:00 | API Gateway design deployed; contact form verified |
| ~11:10 | Route 53 zone created, 9 records copied and verified |
| ~11:20 | BigRock nameservers corrected; registry propagation |
| 11:28:18 | Certificate requested |
| 11:29:38 | **Certificate issued (80 seconds)** |
| 11:31:20 | Certificate attached; aliases added to CloudFront |
| ~11:34 | Apex and www switched to CloudFront ALIAS records — **site live on the domain** |
| 10 Sep | Browser title corrected to "Polaris Aviation" |

Total: about **2 h 50 m**, of which roughly 1 h 20 m went on the two failed
contact-form designs and about 30 minutes on the DNS outage.

---

## 8. Cost

| Item | Monthly | Note |
| --- | --- | --- |
| S3 storage (6.15 MB) | $0.0004 | |
| S3 requests | ~$0.02 | cache misses and deploys |
| CloudFront egress | $0.00 | 1 TB/month always free, no expiry |
| CloudFront requests | $0.00 | 10 M/month always free |
| CloudFront Functions | $0.00 | 2 M/month always free |
| Lambda | $0.00 | 1 M requests + 400,000 GB-s always free |
| API Gateway HTTP API | <$0.01 | $1.00/M requests |
| ACM certificate | $0.00 | |
| Route 53 hosted zone | $0.50 | ALIAS queries to AWS targets are free |
| **Subtotal** | **~$0.53** | |
| GST @ 18% | ~$0.10 | |
| **Total** | **~$0.63 / ₹55** | was ~$14.82 / ₹1,300 |

Design choices made specifically to stay inside the perpetual free tiers:

- **CloudFront Function**, not Lambda@Edge — Lambda@Edge bills from request one.
- **DNS in Route 53 only because Cloudflare was inaccessible** — the $0.50 zone
  fee is the single largest line item on the bill.
- **No Elastic IP** — moot now that EC2 is gone.

Egress headroom: at roughly 400 KB per page view, the free 1 TB covers about
**2.5 million page views per month**.

---

## 9. DNS

Nameservers (set at BigRock):

```
ns-223.awsdns-27.com
ns-1776.awsdns-30.co.uk
ns-693.awsdns-22.net
ns-1415.awsdns-48.org
```

| Name | Type | Value | Purpose |
| --- | --- | --- | --- |
| `@` | A (ALIAS) | CloudFront distribution | website |
| `www` | A (ALIAS) | CloudFront distribution | website (canonical) |
| `mail` | A | `208.91.199.108` | **mail server** |
| `@` | MX | `0 mail.polarisaviation.in` | **mail delivery** |
| `@` | TXT | `v=spf1 a mx include:webhostbox.net ~all` | SPF |
| `autodiscover` | A | `208.91.199.108` | mail client autoconfig |
| `webmail` | A | `208.91.199.108` | webmail UI |
| `cpanel` | A | `208.91.199.108` | old hosting panel |
| `ftp` | A | `208.91.199.108` | old hosting FTP |
| 2 × `_*` | CNAME | `*.acm-validations.aws` | certificate renewal |

`www`, `webmail`, `cpanel` and `ftp` were CNAMEs pointing at the apex in
Cloudflare. They were converted to explicit A records so that moving the apex to
CloudFront could not drag webmail, cPanel or FTP along with it.

**Email still runs on the old host (`208.91.199.108`).** Nothing in this
migration touched it. Do not delete the `mail`, `MX`, `TXT` or `autodiscover`
records.

---

## 10. Verification

| Check | Result |
| --- | --- |
| `https://www.polarisaviation.in/` | 200, valid certificate |
| `https://polarisaviation.in/` | 301 → `https://www.polarisaviation.in/` |
| `http://www…` | 301 → HTTPS |
| All 9 pages | 200 |
| Unknown path | 404, styled page |
| `<title>` | `Polaris Aviation — Forward, Always.` |
| Hero image | 48 KB, `image/webp` |
| `POST /api/contact` `{}` | 422 with field errors |
| Invalid email | 422 |
| Honeypot field set | 200 (bot fooled, no email sent) |
| Malformed JSON | 400 |
| `GET /api/contact` | 405 |
| Direct to API Gateway, no secret header | **403** — origin secret enforced |
| Security headers | HSTS, nosniff, SAMEORIGIN, referrer-policy |
| `mail` / `MX` | unchanged, email path intact |
| CloudFront Function unit tests | 8/8 pass |
| `cfn-lint` | exit 0 |

The single path not exercised is a **successful send** (HTTP 200 with a real
email), which was left to the site owner to test.

---

## 11. Outstanding items

1. **Verify the sending domain with Resend.** `CONTACT_FROM_EMAIL` is blank, so
   Resend uses its shared `onboarding@resend.dev` sender, which **only delivers
   to the address that owns the Resend account**. Real visitor enquiries will not
   arrive properly until `polarisaviation.in` is verified at
   <https://resend.com/domains> and the Lambda environment is set to:
   ```
   CONTACT_FROM_EMAIL=Polaris Aviation <website@polarisaviation.in>
   CONTACT_TO_EMAIL=contact@polarisaviation.in
   ```
   The SPF/DKIM records Resend requires can now be added directly to Route 53.
2. **Delete `~/Downloads/vipul_accessKeys.csv`** — plaintext AWS credentials.
   A replacement key can be self-issued; the policy permits it.
3. **Narrow SSH in the security group** if the group is reused — port 22 is open
   to `0.0.0.0/0`.
4. **Set a billing budget** — Billing → Budgets → a $5/month alert would now be
   a meaningful signal.
5. **Tighten SPF** — `v=spf1 a mx …` authorises whatever the apex A record
   resolves to, which is now CloudFront. `v=spf1 mx include:webhostbox.net ~all`
   is tighter.
6. **Check for a leftover EBS volume** — EC2 → Volumes. An orphaned 8 GB volume
   keeps billing at ~$0.73/month after instance termination.
7. **Commit this work.** Everything is currently uncommitted.

---

## 12. Operating the site

```bash
export PATH="$HOME/Library/Python/3.9/bin:$PATH"   # AWS CLI v1 lives here

npm run deploy:aws          # build, upload, invalidate, verify
npm run images:optimize     # after adding or replacing a hero image
```

Full runbooks:

- `deploy/aws-static/README.md` — deployment, trip hazards, free-tier monitoring
- `deploy/aws-static/DNS-MIGRATION.md` — DNS history and rollback
- `deploy/aws-static/CONSOLE-RUNBOOK.md` — console-only deploy, no access keys

### Key identifiers

| | |
| --- | --- |
| Stack | `polaris-aviation` (`ap-south-1`) |
| S3 bucket | `polaris-aviation-site-619240106472` |
| CloudFront | `E3MGYE7ZEQ924K` / `d2aav527ml2kdq.cloudfront.net` |
| Lambda | `polaris-aviation-contact` |
| HTTP API | `osio5dd3q7` |
| Route 53 zone | `Z079710435EMO6DB8GQO5` |
| Certificate | `…:certificate/4abcc529-7799-4424-be86-f9a9efae1d02` (`us-east-1`) |
| Decommissioned | EC2 `t3.micro` `3.108.52.17`, `ap-south-1b` |
