# Handover — polarisaviation.in

Everything needed to change this site and deploy it. Written for someone (or
some agent) picking it up cold.

Read §4 before touching any photograph. The image pipeline is the part that
looks simple and is not, and most of the wasted effort on this site has been
there.

---

## 1. What this is

A static marketing site for Polaris Aviation, a DGCA regulatory consultancy in
New Delhi. Next.js 16 App Router, Tailwind v4, exported to plain HTML and
served from S3 behind CloudFront. The only dynamic part is the contact form,
which posts to a Lambda.

| | |
| --- | --- |
| Live | https://www.polarisaviation.in |
| CloudFront | https://d2aav527ml2kdq.cloudfront.net |
| Repo | **Two remotes, both live. Push to both.** |
| | `origin` → `VipulPolaraviation/PolarisIndia` (branch `main` tracks this one) |
| | `polaris-aviation` → `Polaris-Aviation/PolarisIndia` (the company org) |

`git push` alone only updates `origin`, because that is what `main` tracks.
The org repo then silently falls behind — it was 9 commits stale once, which
looked from the outside like nothing had been pushed at all. After committing:

```sh
git push origin main && git push polaris-aviation main
git ls-remote origin main; git ls-remote polaris-aviation main   # both should match HEAD
```

AWS, account `619240106472`, region `ap-south-1`, CloudFormation stack
`polaris-aviation`:

| Resource | Value |
| --- | --- |
| S3 bucket | `polaris-aviation-site-619240106472` |
| CloudFront distribution | `E3MGYE7ZEQ924K` |
| Contact Lambda | `polaris-aviation-contact` |
| DNS target | `d2aav527ml2kdq.cloudfront.net` |

Don't hardcode these. `deploy.sh` reads them from the stack at run time, which
is why it keeps working if anything is recreated.

### DNS — verify before you trust any doc, including this one

Checked 2026-12-09:

| | |
| --- | --- |
| Registrar | BigRock |
| Authoritative nameservers | **Cloudflare** — `kia.ns.cloudflare.com`, `hans.ns.cloudflare.com` |
| `www` | CNAME → `d2aav527ml2kdq.cloudfront.net` |
| apex | flattened by Cloudflare to the CloudFront IPs (`18.164.217.x`) |

The domain was migrated to Route 53 earlier in the project and has since been
moved to Cloudflare. **The Route 53 hosted zone `Z079710435EMO6DB8GQO5` still
exists but is no longer authoritative** — editing records there changes
nothing, and it bills ~$0.50/month. Delete it or keep it deliberately, but
don't mistake it for live DNS. `deploy/aws-static/DNS-MIGRATION.md` describes
the Route 53 setup and is now historical.

Traffic still reaches CloudFront either way, so the deploy is unaffected.

**Do not paste example nameservers into the registrar.** That happened once and
took the domain down for about 30 minutes.

---

## 2. Prerequisites

- Node 20+ and npm. `npm ci` to install.
- AWS CLI with credentials for account `619240106472`. Check with
  `aws sts get-caller-identity`. The IAM policy is in
  `deploy/aws-static/iam-policy.json` (compressed to fit the 2,048-character
  inline user-policy limit; the readable version is `iam-policy-full.json`).
- `.env.local` for local dev — copy `.env.example` and fill it in. It is
  gitignored and must stay that way. Never commit or print its values.

Environment variables, by name only:

| Name | Used by | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | contact form | required for delivery |
| `CONTACT_TO_EMAIL` | contact form | where enquiries land |
| `CONTACT_FROM_EMAIL` | contact form | **see §8 — this is why mail isn't arriving** |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | About/Contact map | falls back to a basic embed |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | contact form | defaults to `/api/contact` |
| `NEXT_PUBLIC_SITE_URL` | metadata | defaults to `siteConfig.url` |
| `ORIGIN_SECRET` | Lambda ↔ CloudFront | set by the stack |

---

## 2a. Onboarding another machine or agent

Everything below was verified on the machine that does the live deploys.

### Git — you probably cannot push to both remotes

Access differs per remote and per GitHub account. Check yours before assuming:

```sh
git push --dry-run origin main
git push --dry-run polaris-aviation main
```

A 403 on the dry run means read-only. Known at the time of writing: the account
`shyamsunder-polaris` has **write** on `Polaris-Aviation/PolarisIndia` and
**read-only** on `VipulPolaraviation/PolarisIndia`.

If you can only push to one, push to that one and say so plainly — do not
report the work as pushed. Either have the repo owner grant write, or hand the
commits over. Both remotes must end up at the same SHA:

```sh
git ls-remote origin main
git ls-remote polaris-aviation main
git rev-parse HEAD
```

### AWS — static IAM keys, not SSO

**`aws login` is not an AWS CLI command, and this account does not use SSO.**
If a session here is "expired", that diagnosis is wrong: static keys do not
expire. Either they are absent, or they are wrong, or the IAM user lacks a
permission.

What is actually in use:

| | |
| --- | --- |
| Auth | long-lived IAM access key + secret |
| Stored in | `~/.aws/credentials`, `default` profile |
| Region | `ap-south-1`, in `~/.aws/config` |
| Identity | `arn:aws:iam::619240106472:user/vipul` |
| CLI | **v1** (1.44.87) — v2-only flags such as `--no-cli-pager` will fail |

To set it up on a new machine:

```sh
aws configure            # access key, secret key, region ap-south-1, output json
aws sts get-caller-identity    # must return account 619240106472
```

Keys are not in this repo and must not be. Get them from the account owner, or
create a new IAM user and attach `deploy/aws-static/iam-policy.json` — that is
the minimum set the deploy needs, already compressed to fit the 2,048-character
inline user-policy limit. `iam-policy-full.json` is the readable version.

If `aws sts get-caller-identity` works but the deploy fails, it is a
permissions problem, not a login one. Read the error: it names the action.

### Then

```sh
npm ci
npm run build          # typechecks; catches most mistakes before AWS is involved
npm run deploy:aws
```

Verify it landed using §5, not the deploy's own 200 checks — those only prove
pages exist, not that your change is on them.

## 3. Everyday commands

```sh
npm run dev               # local dev, http://localhost:3000
npm run build             # Node build — typechecks, catches most mistakes
npm run lint
npx tsc --noEmit

npm run images:variants   # rebuild responsive image variants (see §4)
npm run deploy:aws        # build + upload + invalidate. The whole deploy.
```

`npm run deploy:aws` knobs:

```sh
SKIP_BUILD=1 npm run deploy:aws    # upload the existing out/ unchanged
SKIP_LAMBDA=1 npm run deploy:aws   # site only, leave the contact function alone
STACK=other-stack npm run deploy:aws
```

---

## 4. Images — read this before changing a photograph

Three separate rules. Breaking any one of them produces a bug that looks like
a different problem, which is how each of them was found the hard way.

### 4.1 The master's aspect ratio

`object-cover` fills the box and throws away the overflow on one axis. If the
master is **wider** than the box it renders in, it discards the **sides** — and
every subject here is an aircraft photographed side-on, so the sides are the
nose and the tail.

> **Rule: a master's aspect ratio must be at or below the narrowest aspect its
> slot ever renders at.** Then the overflow is always vertical, where there is
> only sky and tarmac to lose.

Narrowest, not average. Measure it in a real browser at 1440 / 1920 / 2560 —
do not estimate. The current values are in `docs/image-credits.md`.

Two slots are portrait on desktop and landscape on mobile, so no crop can
satisfy both. Those are composed instead: the whole frame letterboxed over a
blurred copy of itself (`freighter_about_*`). If you need another, copy that
approach.

### 4.2 The hero wedge

Three heroes are cut by a diagonal `clip-path`. A photograph for those slots
needs the aircraft clear of the left wedge **and** off the right edge. A
picture whose aircraft spans the whole frame cannot work there: crop one way
and the nose goes, crop the other and the tail does, and padding one side only
moves the loss to the other end.

| Slot | Component | Band width | Wedge |
| --- | --- | --- | --- |
| Home | `Hero.tsx` | `w-[62%]` | 12% |
| About, Contact | `PageHero.tsx` | `w-[55%]` | 16% |

The wedge is widest at the top and tapers to nothing at the bottom, so the
margin a photo needs depends on how far down the aircraft sits.

**Verify by drawing the wedge over the master at a fixed width.** Do not judge
a candidate from a contact sheet that letterboxes into a fixed box: the black
bars read as margin inside the photo, and a picture whose aircraft reaches the
frame edge looks fine when it is not. That mistake shipped a broken hero twice.

### 4.3 Variants and content hashing

The export has no image optimiser. `images: { unoptimized: true }` used to be
set, which does more than skip the optimiser — it suppresses the `srcset`
entirely, so one file went to every device. A phone downloaded the 2560px
master; a 2560px screen upscaled whatever it got.

So variants are pre-built:

- `scripts/build-image-variants.mjs` renders each master at the widths in
  `next.config.ts` (`deviceSizes` + `imageSizes`) and writes
  `src/lib/image-variants.json`.
- `src/lib/image-loader.ts` is a custom `next/image` loader that points each
  `srcset` entry at the matching file.

Variant filenames carry the master's content hash:

```
/images/about/about_hero_airliner-5d883643-w1280.webp
```

This is not cosmetic. Images are served `immutable` for a year. While the names
were stable, replacing a photograph put new bytes on S3 under the same URL and
every browser holding the old one kept showing it — the files were correct and
the site still looked wrong. **Invalidating CloudFront clears the edge, not the
visitor's cache.** A new picture now means a new URL.

The generator deletes variants whose hash no longer matches, so superseded
images don't linger in the bucket.

### 4.4 Replacing a photograph — the actual steps

1. Pick a source. Pexels only (see §4.5). Fetch the **unresized original**:
   `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg` — no query
   string. The resized form is much smaller and it is easy to take it by
   mistake.
2. Generate the master at the slot's aspect (§4.1), cropping with `sharp`,
   `fit: "cover"`. Use `position: "centre"` for whole-aircraft subjects —
   `attention` can drift off the subject.
3. If it's a wedge slot, verify against §4.2.
4. Overwrite the master in `public/images/...`.
5. `npm run images:variants`
6. Update the `imageAlt` to describe the new picture. Alt text is not visible
   copy, but it is read aloud, so a stale description is worse than a vague one.
   Don't claim a location the source doesn't establish.
7. Update the row in `docs/image-credits.md`.
8. `npm run build`, then deploy (§5).

### 4.5 Licensing

Every photograph is **Pexels**, which permits commercial use and requires no
attribution.

- **Do not use iStock or Shutterstock.** Downloads without a purchased licence
  are watermarked comps, and unlicensed Getty/iStock use is the most actively
  pursued kind of stock-photo claim.
- **Wikimedia is a trap here.** It has Indian freighters (Blue Dart's 757s)
  that Pexels doesn't, but every one is CC BY-SA, which requires a visible
  credit on the site. That is a product decision, not a technical one — ask
  before taking it on.

### 4.6 No image may appear twice

Enforced by eye, so check it:

```sh
grep -rhoE '/images/[A-Za-z0-9_./-]+\.(jpg|jpeg|png|webp)' src/ \
  | sort | uniq -c | awk '$1>1'
```

A pair is expected only where one page declares the same hero twice — once in
`src/config/hero-images.ts` (the carousel) and once as the non-carousel
fallback in its content file. Anything else is a real duplicate.

---

## 5. Deploying

```sh
npm run deploy:aws
```

That is the whole thing. It:

1. reads the bucket, distribution and function name from the CloudFormation stack
2. runs `scripts/build-s3.mjs` (static export into `out/`)
3. bundles and pushes the contact Lambda
4. syncs `out/` to S3 in two passes — hashed assets `immutable` for a year,
   HTML `must-revalidate`
5. creates a CloudFront invalidation (`/*`, one path, free)
6. curls a few routes and prints their status

`--delete` on the sync matters: without it a removed image stays in the bucket
and stays publicly reachable through CloudFront long after the page referencing
it is gone.

### Verify a deploy properly

The deploy's own check only proves pages return 200. To prove the *content*
landed, compare bytes and use a clean browser profile:

```sh
# the file the live site serves vs the one you built
curl -s https://www.polarisaviation.in/images/<path> -o /tmp/live.webp
md5 -q /tmp/live.webp; md5 -q public/images/<path>

# what a first-time visitor sees, with no cache of your own
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu --user-data-dir=/tmp/fresh-profile \
  --virtual-time-budget=25000 --window-size=1280,700 \
  --screenshot=/tmp/shot.png https://www.polarisaviation.in/about-us
```

Your own browser is the least reliable witness — it is the thing most likely to
be holding a stale copy.

---

## 6. Making common changes

| Change | Where |
| --- | --- |
| Page copy | `src/content/**` — one file per page |
| Phone, address, email, social links | `src/config/site.ts` (single source) |
| Nav and footer links | `src/config/navigation.ts` |
| Home services strip | `src/config/services.ts` |
| Hero carousels | `src/config/hero-images.ts` |
| Page title / description / OG | `pageMetadata()` in `src/lib/seo.ts` |
| Sitemap | `src/app/sitemap.ts` |

**Every page must call `pageMetadata()`.** Next merges metadata from layout to
page *shallowly*: a page declaring a partial `openGraph` replaces the whole
inherited object and silently loses fields. The opposite trap is a page
declaring nothing and inheriting a site-wide canonical — that made four service
pages claim to be duplicates of the homepage, which asks Google to drop them.
`pageMetadata()` always returns a complete block plus a self-referencing
canonical, so nothing is left to inheritance.

---

## 7. Traps that have already cost time

- **Route handlers need `export const dynamic = "force-static"`** under
  `output: "export"`, or the build fails. See `sitemap.ts` / `robots.ts`.
- **Do not set `distDir`.** Under `output: "export"` it is the *output*
  directory, not a build cache. Setting it leaves `out/` missing.
- **Stale generated route types.** `tsconfig.json` hardcodes `.next/types` and
  `.next/dev/types`; `build-s3.mjs` deletes them first. Don't remove that.
- **API routes are parked during the static build.** `build-s3.mjs` moves
  `src/app/api` aside and restores it on exit, including on signals. If a build
  is killed hard, check `.api-parked/` exists and move it back.
- **Headless screenshots lie.** Pages use scroll reveals; a shot taken mid
  animation shows a blank hero and looks like a missing image. Warm the route
  first, use a long `--virtual-time-budget`, and confirm against the DOM
  (`data-reveal="shown"`) before believing it.
- **`sips`/`du` loops and heredocs in one command** break on this machine's old
  bash. Keep shell commands simple.

---

## 8. Outstanding — not done, and why

1. **The contact form does not reach the client's inbox.** The Resend sending
   domain is unverified and `CONTACT_FROM_EMAIL` is blank, so Resend uses its
   shared sender, which only delivers to the address that owns the Resend
   account. The form accepts submissions on the live site, so enquiries may be
   arriving and going nowhere. Fix: verify `polarisaviation.in` at
   https://resend.com/domains, then set `CONTACT_FROM_EMAIL` to something like
   `Polaris Aviation <website@polarisaviation.in>`.
2. **Google Search Console** is not verified and the sitemap is not submitted.
   Until then the SEO work is invisible to Google.
3. **Google Business Profile** is unclaimed. This is the main lever for the
   brand query against the similarly-named US firm.
4. **polarisindia.org** is still live and still serving its own content, so it
   competes with this site for the same searches. A ready-to-upload redirect
   and the cPanel steps are in `deploy/polarisindia-org/`. It needs HostGator
   cPanel access, which this repo does not have. Redirect rather than delete —
   the reasoning is in that README.
5. **Social profiles.** `siteConfig.social` has LinkedIn only. Facebook, X and
   Instagram are empty strings, which render no icon and publish no `sameAs`
   claim. Paste URLs in when they exist; nothing else needs changing.
6. **Not every aircraft is Indian.** NSOP, ATO/GTO and IT Solutions use foreign
   or generic imagery because Pexels has no Indian business-jet,
   ground-handling or flight-training photograph. Verified by reading the
   search listings, not assumed. See `docs/image-credits.md`.
7. **Unused files.** A list of unreferenced images and components was produced
   but nothing was moved. `public/images/generated-heroes/` in particular is
   retired AI art that `optimize-images.mjs --check` still guards — remove the
   check and the files together or neither.

---

## 9. Other docs

| File | What's in it |
| --- | --- |
| `docs/image-credits.md` | Every photograph, its Pexels ID, slot, aspect ratios, and the cropping rules |
| `docs/DEPLOYMENT-REPORT.md` | How the EC2 → S3/CloudFront migration was done and why |
| `deploy/aws-static/README.md` | Stack creation, IAM, troubleshooting |
| `deploy/aws-static/DNS-MIGRATION.md` | Route 53 and BigRock (historical — DNS is on Cloudflare now) |
| `deploy/polarisindia-org/` | Retiring the old domain into this one |
| `deploy/aws-static/CONSOLE-RUNBOOK.md` | Doing it through the AWS console instead |
| `AGENTS.md` | Repo instructions, auto-written by `next dev` |
</content>
