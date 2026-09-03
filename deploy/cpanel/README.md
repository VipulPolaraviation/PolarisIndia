# Deploying to cPanel (PHP-only hosting)

This host has no Node, so the site ships as **static HTML** and the contact form
is handled by a small **PHP** endpoint. Everything is generated from this same
codebase — nothing is maintained twice.

```bash
npm run build:static
```

That produces `out/`, which is a complete `public_html`:

| In `out/` | What it is |
|---|---|
| `index.html`, `about-us.html`, … | The exported pages, one per route |
| `_next/` | JS, CSS and self-hosted fonts (fingerprinted, cached for a year) |
| `images/`, `logo/`, `icon.png`, … | Static assets |
| `about-us/`, `nsop/`, … (directories) | Next's client-navigation payloads — **do not delete** |
| `.htaccess` | Clean URLs, HTTPS + non-www redirects, caching, security headers |
| `api/contact.php` | The form endpoint |
| `api/email-template.*`, `api/email-paragraph.html`, `api/email-subject.txt` | The enquiry email, generated from `src/lib/email-template.ts` |
| `api/polaris_lockup_email.png` | Logo, inlined into the email |

## One-time setup

1. **Upload.** Put the **contents** of `out/` into `public_html` — including the
   dotfile `.htaccess` (enable "show hidden files" in File Manager, or use the
   zip route below).
2. **Add the secrets file.** Copy `polaris-config.example.php` to your cPanel
   **home directory** — one level *above* `public_html` — as
   `polaris-config.php`, fill in the Resend API key, and `chmod 600` it.
   It must not live inside `public_html`.
3. **Check PHP.** cPanel → MultiPHP Manager: PHP **8.0+** for the domain
   (the endpoint uses typed properties and `never` return types). `curl` and
   `mbstring` extensions must be enabled — both are standard.
4. **HTTPS.** cPanel → SSL/TLS Status → run AutoSSL for `polarisaviation.in`.
   The `.htaccess` force-redirects to HTTPS, so do this before going live or the
   site will redirect-loop on a host without a certificate.

### Uploading as a zip (faster, keeps dotfiles)

```bash
cd out && zip -r ../polaris-site.zip . -x '.DS_Store' && cd ..
```

Upload `polaris-site.zip` to `public_html` in File Manager, then **Extract**,
then delete the zip.

## Verifying the deploy

```bash
# pages resolve without .html
curl -sI https://polarisaviation.in/about-us | head -1

# .html redirects to the clean URL
curl -sI https://polarisaviation.in/about-us.html | grep -i location

# the endpoint rejects an empty submission (422 with field errors)
curl -s -X POST https://polarisaviation.in/api/contact.php \
  -H 'Content-Type: application/json' -d '{}'

# a real send (should return {"ok":true} and arrive in the inbox)
curl -s -X POST https://polarisaviation.in/api/contact.php \
  -H 'Content-Type: application/json' \
  -d '{"name":"Deploy test","email":"contact@polarisaviation.in","message":"Testing from cPanel."}'
```

If a send fails, the endpoint returns a neutral message to the browser and logs
the provider's actual reason. Look in cPanel → **Errors**, or
`~/logs/`, for lines starting `[contact]`.

## Redeploying after a change

```bash
npm run build:static
```

Re-upload `out/`. Two things do **not** need re-uploading: `polaris-config.php`
(it lives outside the web root) and nothing else is stateful — the site has no
database.

Because `_next/` filenames are fingerprinted, stale caches are not a problem;
`.htaccess` tells browsers to revalidate the HTML on every visit.

## What differs from the Node build

| | Node (`npm run build`) | Static (`npm run build:static`) |
|---|---|---|
| Contact form | `/api/contact` route handler | `/api/contact.php` |
| Images | optimised on demand by `next/image` | served as-is (`images.unoptimized`) |
| Email preview | `/api/dev/email-preview` | not deployed (dev only) |

`scripts/build-static.mjs` moves `src/app/api` aside during the export, because
`output: "export"` refuses to build POST route handlers — and restores it
afterwards, including on failure. If a build is ever interrupted mid-way, look
for a `.api-parked/` directory at the repo root and move it back to
`src/app/api`.

## Keeping the two paths honest

The email design lives only in `src/lib/email-template.ts`. The build renders it
in token mode for PHP to fill in, and

```bash
npx tsx scripts/verify-email-parity.ts out
```

re-implements the PHP substitution in Node and asserts both paths produce
**byte-identical** subject, HTML and text — including escaping of hostile input.
Run it after touching the template or the endpoint.
