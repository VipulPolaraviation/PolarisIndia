# Retiring polarisindia.org

The old site is still live and still serving its own content, which means it
competes with polarisaviation.in for the same searches. This folder closes it
properly.

## Current state, checked 2026-12-09

| | |
| --- | --- |
| URL | https://polarisindia.org (and `www.`) — both return **200** |
| Host | HostGator India, `162.241.85.145`, Apache |
| Nameservers | `sns9.hostgator.in`, `sns10.hostgator.in` |
| Content | Static HTML, last modified **17 Aug 2024** |
| Pages | `About-Us`, `Contact-Us`, `Scheduled-Operators`, `NSOP`, `Freighter-Ops`, `FO-coming-up`, `ATO-GTO`, `CPL-ATPL`, `Special-Projects`, `Home-old` |

## Redirect, don't delete

Deleting the site is the intuitive move and the wrong one. The domain has been
up since 2024 and carries whatever links and ranking it has accumulated.
Deleting discards all of it and leaves a dead domain that can still surface in
results for a while.

A 301 is the instruction that *moves* that value to the new site and stops the
old URLs competing, because they no longer serve content of their own. It is
strictly better for the outcome you want.

## public_html is shared — do not use a blanket rule

Checked 2026-12-09: `public_html` on this cPanel account holds more than the
old Polaris site. Alongside the `.html` pages there are `blog/`, `book/`,
`dms/`, `ebook/`, `exam/`, `moodledata/` and `OwncloudDataDirectory/`, and
both `/blog/` and `/dms/` still respond.

`.htaccess` rules apply to every subfolder beneath them. A blanket
`Redirect 410 /` in `public_html` would take those down too, and if any other
domain or subdomain uses one of those folders as its document root, that site
goes dark with no obvious cause.

`htaccess-take-offline` is therefore scoped to top-level files only. Before
widening it, check **cPanel → Domains** — the "Document Root" column shows
which folder each domain points at.

## Two ways to do it — pick one

Both are a single file uploaded to `public_html` as `.htaccess`. Neither
deletes anything; every file stays in cPanel and both are reversible by
deleting the file.

| File here | What visitors get | Keeps SEO value? |
| --- | --- | --- |
| `htaccess-take-offline` | **410 Gone** — site stops showing | No. Ranking is dropped, not moved. |
| `htaccess-redirect-to-new-site` | **301** to the matching page on polarisaviation.in | Yes. Transfers it. |

`htaccess-take-offline` is the one to use if you simply want it shut. It
returns 410 rather than 404 deliberately: 404 means "not here, maybe later"
and Google retries for months, 410 means "deliberately removed" and de-indexes
faster.

Note that taking it offline this way **does not stop the hosting bill** — the
account stays active, which is what keeps the files available in cPanel. To
stop paying, cancel the plan in the HostGator billing portal (not cPanel,
which has no billing controls), and cancel the domain separately if you also
want that gone.

## Steps

1. Log in to the HostGator cPanel for polarisindia.org.
2. **File Manager** → `public_html`.
3. **Settings** (top right) → tick **Show Hidden Files (dotfiles)** → Save.
4. If a `.htaccess` already exists, download a copy first. Then upload your
   chosen file from this folder, **renamed to `.htaccess`**, replacing it.
5. Verify — this is the part that matters:

   ```sh
   curl -sI https://polarisindia.org/About-Us.html | head -3
   # expect: HTTP/1.1 301  and  Location: https://www.polarisaviation.in/about-us

   curl -sI https://polarisindia.org/ | head -3
   # expect: HTTP/1.1 301  and  Location: https://www.polarisaviation.in/
   ```

   A **301** is required. If it says 302, the redirect is temporary and search
   engines will keep the old URL indexed.

6. In Google Search Console, once polarisaviation.in is verified (still
   outstanding — see `docs/HANDOVER.md` §8), use **Change of Address** to tell
   Google the move is permanent. This is what actually transfers the signals;
   the redirect alone is slower.

## Afterwards

- Leave the redirect in place. It is not a temporary step — removing it later
  re-creates the competing site.
- Keep paying for the domain. If it lapses, the redirect dies and someone else
  can register it.
- Do not also delete the files in `public_html` straight away. The `.htaccess`
  intercepts every request before Apache serves anything, so they are already
  unreachable; keeping them means the redirect map can be checked against the
  original pages if a mapping turns out wrong.

## If you want it simply switched off instead

Not recommended, for the reasons above. But if that is the decision, park the
domain in cPanel or remove the DNS A record — and accept that the accumulated
ranking is lost rather than transferred.
