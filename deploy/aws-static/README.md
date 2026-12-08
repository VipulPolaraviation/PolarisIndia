# S3 + CloudFront deployment

Static hosting designed to sit inside AWS's **perpetual** free tiers. Replaces
the EC2/Node deployment in `deploy/ec2/` at roughly 1/500th of the cost.

```
Visitor ──▶ CloudFront ──┬──▶ S3 bucket (private, OAC)      static HTML/CSS/JS/images
                         │    + CloudFront Function          /about-us → /about-us.html
                         └──▶ Lambda Function URL (SigV4)    POST /api/contact
```

## Why this is nearly free

| Service | Free allowance | Expires? |
| ------- | -------------- | -------- |
| CloudFront egress | 1 TB/month | **Never** |
| CloudFront requests | 10 M/month | **Never** |
| CloudFront Functions | 2 M invocations/month | **Never** |
| Lambda | 1 M requests + 400,000 GB-s/month | **Never** |
| ACM certificate | unlimited | **Never** |
| S3 storage | 5 GB — *12 months only* | Yes |

The site is ~6 MB and serves well under 1 TB, so the only real charge is S3
storage and requests once the 12-month S3 allowance lapses: **a few cents a
month.** Not literally zero, but ₹2–4 rather than ₹1,300.

Three choices exist specifically to avoid recurring cost:

- **Lambda Function URL, not API Gateway.** API Gateway is $1.00/M requests with
  no perpetual free tier. A Function URL behind CloudFront does the same job free.
- **CloudFront Function, not Lambda@Edge.** Lambda@Edge bills from the first
  request; CloudFront Functions give 2 M/month free.
- **DNS stays where it is, not Route 53.** A hosted zone is $0.50/month.

## One-time setup

### 1. Create the stack

```bash
brew install awscli     # if needed
aws configure           # access key, secret, region ap-south-1
./deploy/aws-static/create-stack.sh
```

Reads the Resend key out of `.env.local` so it never lands in shell history,
waits for the stack, and prints the outputs. Re-running it updates the stack
rather than failing, so it is safe to use for parameter changes too.

Takes about 15 minutes, almost all of it CloudFront propagating.

<details>
<summary>Doing it in the console instead</summary>

CloudFormation (**ap-south-1**) → Create stack → With new resources → **Upload
a template file** → `deploy/aws-static/template.yaml` → stack name
`polaris-aviation` → fill the parameters, leaving `AcmCertificateArn` blank →
acknowledge IAM resources → Submit.

This path needs `cloudformation:CreateUploadBucket`, which the CLI path does not
— see the trip hazard about it below.
</details>

### 2. Deploy the content

The stack creates empty infrastructure; this puts the site in it. The console
cannot do this part — 180 files and a Lambda zip need the CLI.

```bash
./deploy/aws-static/deploy.sh
```

This builds the static export, bundles the Lambda, uploads with per-file cache
headers, pushes the function code, invalidates the CDN, and verifies each page
returns 200.

### 3. You are live

The `DistributionDomain` output is a working HTTPS URL, e.g.
`https://d1a2b3c4e5f6.cloudfront.net` — a valid certificate, no DNS required.
**This is the point at which the EC2 instance can be terminated.**

### 4. Attach the real domain — *needs DNS access*

Only do this once someone can edit DNS for `polarisaviation.in`.

1. **ACM** in **us-east-1** — not ap-south-1. CloudFront only accepts
   certificates from us-east-1, regardless of where this stack lives.
2. Request a public certificate for `polarisaviation.in` **and**
   `www.polarisaviation.in`, DNS validation.
3. ACM gives you CNAME records to add to DNS. Add them, wait for **Issued**.
4. CloudFormation → the stack → **Update** → **Use current template** → set
   `AcmCertificateArn` to the new ARN → Submit.
5. Point DNS at the `DnsTarget` output:

   | Type | Name | Content |
   | ---- | ---- | ------- |
   | CNAME | `www` | `dxxxx.cloudfront.net` |
   | CNAME | `@` | `dxxxx.cloudfront.net` |

   An apex CNAME is not valid in plain DNS, but Cloudflare flattens it
   automatically. On other providers use an ALIAS/ANAME record.

## Routine deploys

```bash
npm run deploy:aws
```

`SKIP_BUILD=1` uploads the existing `out/`. `SKIP_LAMBDA=1` leaves the contact
function untouched.

## Changing images

`src/config/hero-images.ts` points at `.webp`, not the `.png` originals. After
adding or replacing a hero:

```bash
npm run images:optimize
```

The build refuses to run if a `.webp` is missing or older than its `.png`, so a
stale conversion cannot reach production.

## Trip hazards

- **`not authorized to perform: cloudformation:CreateUploadBucket`.** This comes
  from the console's *Upload a template file* option, which stages your template
  in a bucket it creates first. Use `create-stack.sh` instead — `--template-body`
  sends the template inline (limit 51,200 bytes; this one is ~13 KB) so no
  staging bucket is needed and the permission is irrelevant.
- **Other `not authorized` errors** mean the IAM user is too restricted. Give
  `deploy/aws-static/iam-policy.json` to an account administrator to attach
  (IAM → Users → *user* → Add permissions → Create inline policy → JSON). The
  quick-and-dirty alternative is the managed policies `AWSCloudFormationFullAccess`,
  `AmazonS3FullAccess`, `CloudFrontFullAccess`, `AWSLambda_FullAccess` and
  `IAMFullAccess` — broader than needed, but a single screen for an admin.
- **The certificate must be in us-east-1.** A certificate in ap-south-1 will not
  appear in CloudFront's picker, and this is the single most common way this
  setup goes wrong.
- **`aws s3 sync` alone is not enough** — without an invalidation, edge caches
  keep serving the old HTML. `deploy.sh` always invalidates.
- **`/*` is one invalidation path**, not thousands. 1,000/month are free, so
  deploying often costs nothing. Listing files individually would burn the quota.
- **The contact form needs `RESEND_API_KEY`** in the Lambda's environment. Without
  it the form returns 503 "Email delivery is not configured yet" — by design, so
  a missing key is visible rather than silent.
- **`CONTACT_FROM_EMAIL` blank** means Resend sends from its shared
  `onboarding@resend.dev`, which **only delivers to the address that owns the
  Resend account**. Fine for testing; verify the domain at
  <https://resend.com/domains> before launch.
- **Deleting the stack does not delete the bucket.** It is `Retain` on purpose,
  so a stack mistake cannot destroy the site content. Empty and delete it by
  hand if you really want it gone.

## Verifying the free tier is holding

Billing → **Free tier** shows usage against each allowance. The line to watch is
CloudFront data transfer; at ~400 KB/page you would need roughly 2.5 M pageviews
in a month to reach 1 TB.
