# Deploying to Vercel

Vercel runs this app natively — the `/api/contact` route handler, `next/image`
optimisation and the server components all work with no changes. Nothing from
`deploy/cpanel/` is used here; that path exists only for PHP-only hosting and is
dormant unless `BUILD_TARGET=static` is set.

## First deploy

The repo is already on GitHub at `Polaris-Aviation/PolarisIndia`, so:

1. Commit and push whatever is outstanding.
2. Go to **vercel.com/new**, import that repository.
3. Framework preset: **Next.js** (auto-detected). Leave build command, output
   directory and install command untouched — the defaults are correct.
4. Add the environment variables below **before** the first build, then Deploy.

## Environment variables

Set these in **Project → Settings → Environment Variables**, for *Production*
and *Preview*.

| Variable | Value | Notes |
|---|---|---|
| `RESEND_API_KEY` | `re_…` | From resend.com/api-keys. Required, or the form returns 503. Mark it as a **secret**. |
| `CONTACT_TO_EMAIL` | `contact@polarisaviation.in` | Where enquiries land. |
| `CONTACT_FROM_EMAIL` | *(leave unset for now)* | Unset falls back to Resend's shared sender, which only delivers to the address that owns the Resend account. Set it to ` Polaris Aviation <website@polarisaviation.in>` once the domain is verified at resend.com/domains. |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | your Maps embed key | Optional; the office map falls back to a keyless embed without it. **Restrict the key by HTTP referrer** in Google Cloud — anything `NEXT_PUBLIC_*` is visible in the browser bundle. |
| `NEXT_PUBLIC_SITE_URL` | `https://polarisaviation.in` | Only needed if the canonical host differs from `siteConfig.url`. See the note below. |

Do **not** set `NEXT_PUBLIC_CONTACT_ENDPOINT` on Vercel. It exists for the
static/PHP build; leaving it unset makes the forms post to `/api/contact`, which
is what you want here.

Changing an environment variable does not rebuild the site — redeploy after
editing one.

## Custom domain

1. **Project → Settings → Domains** → add `polarisaviation.in` and
   `www.polarisaviation.in`, choosing one as primary (Vercel will redirect the
   other). The site's own metadata currently says
   `https://www.polarisaviation.in` — see `siteConfig.url`. Pick the same host
   in both places, or set `NEXT_PUBLIC_SITE_URL` to whichever you choose.
2. Point DNS at Vercel as instructed on that screen — typically an `A` record
   for the apex and a `CNAME` for `www`.
3. **Leave the MX records alone.** Mail for `@polarisaviation.in` is handled
   separately; changing the website's `A`/`CNAME` does not move email, but
   deleting or replacing MX records would break it — including the address the
   contact form sends to.
4. Vercel issues the TLS certificate automatically once DNS resolves.

Until DNS is switched, the deployment is reachable at its
`*.vercel.app` URL and the domain keeps serving whatever is on the old host.

## Verifying a deploy

```bash
# replace with your deployment URL
D=https://polarisaviation.in

curl -sI $D/ | head -1
curl -sI $D/about-us | head -1

# validation only — sends no email
curl -s -X POST $D/api/contact -H 'Content-Type: application/json' -d '{}'

# a real send
curl -s -X POST $D/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"Deploy test","email":"contact@polarisaviation.in","message":"Testing from Vercel."}'
```

`{"errors":{…}}` from the first POST means the route is live. If a real send
returns 502, the provider's reason is in **Vercel → Deployment → Functions →
Logs**, on a line starting `[contact]`.

## Notes specific to this app

- The enquiry email inlines the logo by reading
  `public/logo/polaris_lockup_email.png` from disk. `outputFileTracingIncludes`
  in `next.config.ts` keeps that file in the function bundle — do not remove it,
  or the email silently falls back to a text wordmark.
- `/api/dev/email-preview` returns 404 when `NODE_ENV=production`, so it is
  automatically unavailable on Vercel.
- Every page is statically prerendered, so they are served from the edge cache;
  only `/api/contact` runs as a function.
