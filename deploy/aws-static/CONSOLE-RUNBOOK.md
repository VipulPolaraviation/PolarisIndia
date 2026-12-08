# AWS console runbook — no CLI, no access keys

Deploys the Polaris Aviation site to S3 + CloudFront entirely through the AWS
console. Written for someone sitting at a browser with admin access, possibly on
a machine that is not their own.

**Account:** `619240106472` · **Region:** `ap-south-1` (Asia Pacific, Mumbai)

**Time:** ~35 minutes, of which ~15 is waiting for CloudFront.

## What to bring

The file `dist/polaris-aws-console-bundle.zip` from this repo (4.7 MB). Generate
it with `npm run bundle:console`, then unzip it wherever you'll be working. It
contains:

| In the bundle | Used in |
| ------------- | ------- |
| `template.yaml` | Step 2 |
| `contact-lambda.zip` | Step 3 |
| `site/` (172 files) | Step 4 |
| `iam-policy.json` | Step 1 |

You will also need the **Resend API key** (in `.env.local`, the
`RESEND_API_KEY=` line). Nothing in the bundle contains it.

---

## Step 1 — Make yourself self-sufficient · 4 minutes

**Do not skip this.** It is the only step that stops you needing admin help
again, and it is much easier to do now than to arrange later.

You are not asking anyone for a key here — *you* are creating one for *your own*
user while you happen to have the permission to do so.

### 1a. Attach the deployment policy

1. Search **IAM** → **Users** → click **vipul**
2. **Permissions** tab → **Add permissions** ▾ → **Create inline policy**
3. Click the **JSON** tab
4. Delete what's there, paste the entire contents of `iam-policy.json`
5. **Next** → Policy name: `PolarisDeployment` → **Create policy**

Scoped to resources named `polaris-aviation-*`, the CloudFormation staging
bucket, and the signed-in user's own access keys. It cannot touch anything else
in the account.

> **If you see "policy exceeds the non-whitespace character limit of 2048":**
> you have pasted `iam-policy-full.json`. Use `iam-policy.json` — it is the same
> permissions compressed to 932 characters with service-level wildcards, which
> fits the inline limit for a user. The full version is kept only for reference,
> and for anyone who prefers a customer-managed policy (limit 6,144) created via
> IAM → Policies → Create policy.

### 1b. Create an access key for yourself

1. Still on **vipul** → **Security credentials** tab
2. Scroll to **Access keys** → **Create access key**
3. Use case: **Command Line Interface (CLI)** → tick the confirmation → **Next**
4. Description: `polaris deploys` → **Create access key**
5. **Download .csv file** — the secret is shown once and never again

> Keep that CSV private; it is equivalent to a password. If it ever leaks,
> return to this screen and deactivate the key.

**If Step 1 succeeds, you can stop here.** Everything below becomes two
commands back in the terminal, and every future content update takes 30 seconds
instead of 20 minutes of clicking:

```bash
aws configure                          # paste the key, region ap-south-1
./deploy/aws-static/create-stack.sh
./deploy/aws-static/deploy.sh
```

Continue to Step 2 only if Step 1b is genuinely not permitted.

---

## Step 2 — Create the infrastructure · 15 minutes

1. **Set the region first.** Top-right region menu → **Asia Pacific (Mumbai)
   ap-south-1**. Getting this wrong puts everything in the wrong place.
2. Search **CloudFormation** → **Create stack** ▾ → **With new resources
   (standard)**
3. *Prepare template*: **Choose an existing template**
4. *Template source*: **Upload a template file** → **Choose file** →
   `template.yaml`
5. **Next**
6. **Stack name:** `polaris-aviation` — type it exactly; the deploy scripts
   default to this name
7. Parameters:

   | Parameter | Value |
   | --------- | ----- |
   | `AcmCertificateArn` | **leave empty** |
   | `ContactFromEmail` | **leave empty** |
   | `ContactToEmail` | the address enquiries should reach |
   | `DomainName` | `polarisaviation.in` |
   | `ProjectName` | `polaris-aviation` |
   | `ResendApiKey` | paste the key (it will show as dots) |

   `AcmCertificateArn` empty is deliberate — it makes the site serve on its own
   `*.cloudfront.net` address with a valid certificate, requiring no DNS access.

8. **Next**
9. Scroll to the bottom → **Capabilities** → tick **"I acknowledge that AWS
   CloudFormation might create IAM resources"**
10. **Next** → **Submit**

Now wait. The **Events** tab shows progress; CloudFront takes 10–15 minutes on
its own. When the status reads **CREATE_COMPLETE**, open the **Outputs** tab and
write these down — you need them in the next steps and afterwards:

| Output | Looks like | Needed for |
| ------ | ---------- | ---------- |
| `BucketName` | `polaris-aviation-site-619240106472` | Step 4 |
| `ContactFunctionName` | `polaris-aviation-contact` | Step 3 |
| `DistributionDomain` | `https://d1a2b3c4e5.cloudfront.net` | Step 5 |
| `DistributionId` | `E1A2B3C4D5E6F7` | future cache clears |
| `DnsTarget` | `d1a2b3c4e5.cloudfront.net` | Step 6 |

> **If it fails:** the Events tab, sorted newest-first, names the resource and
> the reason. Anything saying *not authorized* means the account you're using
> lacks a permission. Fix it, then **Delete stack** and start Step 2 again —
> a `ROLLBACK_COMPLETE` stack cannot be updated, only deleted.

---

## Step 3 — Put the real code in the Lambda · 2 minutes

The stack created the function with a placeholder that returns 503. This
replaces it.

1. Search **Lambda** → **Functions** → click **polaris-aviation-contact**
2. **Code** tab → **Upload from** ▾ (right-hand side) → **.zip file**
3. **Upload** → choose `contact-lambda.zip` → **Save**
4. Confirm the key came through: **Configuration** tab → **Environment
   variables** → `RESEND_API_KEY` should be listed with a value

If `RESEND_API_KEY` is missing or blank, the form will return *"Email delivery
is not configured yet"*. Add it here and **Save**.

---

## Step 4 — Upload the site · 5 minutes

1. Search **S3** → **Buckets** → click **polaris-aviation-site-619240106472**
2. Click **Upload**
3. Open the unzipped `site/` folder in your file manager, select **everything
   inside it** (all files *and* all folders — `Cmd+A` / `Ctrl+A`), and drag the
   selection onto the upload area

   > ### ⚠️ The one mistake that breaks everything
   >
   > Upload the **contents of** `site/`, never the `site/` folder itself.
   > Dragging the folder makes every object `site/index.html` instead of
   > `index.html`, and every page returns 404. If the file list in the console
   > shows paths starting `site/`, cancel and start again.

4. Confirm the list shows **172 files**, including `index.html` at the top level
5. Scroll to the bottom → **Upload**, and wait for *"Upload succeeded"*

Cache headers are not set by this route. That is fine — CloudFront's cache
policy still caches everything for a day. See the appendix if you want the
optimal headers later.

---

## Step 5 — Check it works · 2 minutes

Open the `DistributionDomain` URL from Step 2.

| Check | Expected |
| ----- | -------- |
| Home page | loads with images |
| `/about-us`, `/nsop`, `/ato-gto` | all load |
| Any nonsense path | your 404 page |
| Padlock in address bar | present — HTTPS by default |
| Contact form | submits and the email arrives |

If pages load but CSS is missing, `_next/` didn't upload — recheck Step 4.
If every page 404s, you uploaded the folder instead of its contents.

**You are now live and paying roughly $0.02/month.**

---

## Step 6 — The custom domain · needs DNS access

Only possible once someone can edit DNS for `polarisaviation.in`. The site works
fine on the CloudFront URL until then.

1. **Switch region to `us-east-1` (N. Virginia).** CloudFront only accepts
   certificates from us-east-1, no matter where the stack lives. This is the
   most common thing people get wrong.
2. **Certificate Manager** → **Request certificate** → *Public* →
   domains `polarisaviation.in` **and** `www.polarisaviation.in` → **DNS
   validation** → Request
3. The certificate page lists CNAME records. Add them in Cloudflare. Wait for
   status **Issued** (usually minutes).
4. Copy the certificate **ARN**
5. Back to **CloudFormation** in **ap-south-1** → the stack → **Update** →
   **Use existing template** → set `AcmCertificateArn` to that ARN → Next →
   Next → re-tick the IAM acknowledgement → **Submit**
6. In Cloudflare DNS, replace the existing records:

   | Type | Name | Content | Proxy |
   | ---- | ---- | ------- | ----- |
   | CNAME | `www` | *(the `DnsTarget` value)* | DNS only |
   | CNAME | `@` | *(the `DnsTarget` value)* | DNS only |

   Cloudflare flattens the apex CNAME automatically. Delete the old
   `208.91.199.108` A records for `@` and `www` — **but leave the `MX` record
   and the `mail` record alone, or company email stops working.**

---

## Step 7 — Stop paying for EC2 · 2 minutes

**Only after Step 5 passes.** Termination is irreversible.

1. **EC2** → **Instances** → select **polaris-aviation** (`3.108.52.17`)
2. **Instance state** ▾ → **Terminate instance** → confirm
3. **EC2** → **Volumes** — if an 8 GB volume shows *available* rather than
   disappearing, delete it; an orphaned volume keeps billing at ~$0.73/month
4. **EC2** → **Elastic IPs** — if any are listed and unattached, release them;
   AWS bills unattached addresses at ~$3.65/month

This is what takes the bill from ~$14.82/month to ~$0.02.

---

## Bring these back

Whatever else happens, note these down so the next session can pick up without
console access:

- [ ] `DistributionDomain` — the live URL
- [ ] `DistributionId`
- [ ] `BucketName`
- [ ] Whether Step 1b succeeded (access key created?)

---

## Appendix — optimal cache headers

The console upload gives every file the same caching. To set the ideal headers,
run this once from the terminal after Step 1b:

```bash
./deploy/aws-static/deploy.sh
```

It applies a year of immutable caching to the content-hashed `_next/static`
files, a month to images, and revalidate-always to HTML — then invalidates the
CDN. Doing this by hand in the console means three separate uploads with
different metadata, which is error-prone and not worth it.

## Appendix — future content updates

**With an access key (Step 1b done):** `npm run deploy:aws`.

**Console only:** repeat Step 4, then **CloudFront** → the distribution →
**Invalidations** → **Create invalidation** → path `/*`. Without the
invalidation, visitors keep seeing the old pages for up to a day. `/*` counts as
one path against 1,000 free per month.
