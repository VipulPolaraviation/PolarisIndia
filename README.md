#  Polaris Aviation 

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Milestone status

- [x] **M1 — Folder structure + reusable components.** Routes, components, config, content and types.
- [x] **M2 — Design system + all nine pages built from the mockups.** Tokens sampled from the screenshots, Poppins, light/dark theme, assets imported and cleaned. See [docs/reference/README.md](docs/reference/README.md) for the asset and content decisions.
- [x] **M2.1 — Sidebar replaced by the top navbar** from the supplied mockups.
- [x] **M2.2 — Modern nav, motion pass, Our Achievements route.** Chip nav with a
  hidden-scrollbar scroll rail, scroll-reveal motion system, and a data-driven
  achievements page (project list still to be filled in).
- [ ] M3 — Real copy and photography for Freighter Operations and Special Projects; confirm the contact details.
- [x] **M4a — Contact form delivery via Resend.** Needs a `RESEND_API_KEY` in
  `.env.local` before it actually sends; see below.
- [ ] M4b — SEO metadata sweep, analytics.

## Design system

Tokens live in [src/app/globals.css](src/app/globals.css): a `@theme` block for
the brand scale and one set of semantic variables per theme (`--page`, `--card`,
`--accent`, …) swapped by `data-theme` on `<html>`. Components read the semantic
variables (`bg-(--card)`), never raw hex, so the dark palette needs no component
changes. Values were sampled from the mockups — accent `#0658f5`, ink `#081228`,
body `#52555f`, tint `#e9f1fe`.

Icons come from one registry ([src/components/ui/Icon/registry.ts](src/components/ui/Icon/registry.ts))
and render as vectors; the pack's PNG icon crops are archived under `public/icons/`
but unused (opaque, and too small). Photos and the logo do come from the pack.

## Structure

```
src/
├── app/                        # routes; one folder per sidebar item
│   ├── layout.tsx              # ThemeProvider + PageShell
│   ├── page.tsx                # Home
│   ├── scheduled-operators/
│   ├── nsop/
│   ├── freighter-operations/
│   ├── special-projects/       # reachable from the service cards only
│   ├── ato-gto/
│   ├── cpl-atpl/
│   ├── about-us/               # About + Contact merged, #contact anchor
│   ├── api/contact/route.ts    # contact form endpoint
│   ├── loading.tsx
│   └── not-found.tsx
├── components/
│   ├── layout/                 # Navbar, Logo, ThemeToggle, Footer, PageShell
│   ├── motion/                 # Reveal, Stagger, CountUp
│   ├── ui/                     # Button, Card, Input, Textarea, Icon, DotGrid, …
│   ├── common/                 # ServiceCard, FeatureCard, StatCard, InfoRow
│   ├── sections/
│   │   ├── home/               # Hero, Mission, WhyPolaris, TeamStats, …
│   │   ├── service/            # ServicePage composes the shared service layout
│   │   ├── contact/            # GetInTouch, SupportGrid — render inside About
│   │   ├── about/              # AboutJump, AboutTeam, SubsidiaryBand, OfficeLocation
│   │   ├── achievements/       # Our Achievements: grid, filters, featured, steps
│   │   ├── cpl/                # CPL/ATPL recruitment page
│   │   ├── freighter/          # Freighter Operations template page
│   │   └── shared/             # PageHero, CTABand
│   └── forms/                  # ContactForm, NewsletterForm
├── config/                     # site.ts, navigation.ts, services.ts
├── content/                    # page copy, kept out of components
│   ├── home.ts
│   ├── about.ts
│   └── services/               # one file per service + index registry
├── hooks/                      # useTheme, useMediaQuery, useScrollLock
├── lib/                        # utils, constants (ROUTES), validators
├── providers/                  # ThemeProvider + themeStore
└── types/                      # NavItem, ServiceDetail, Stat, Feature, …
public/
├── images/
│   ├── home/ thumbs/ scheduled/ nsop/ freighter/ ato-gto/ cpl-atpl/ contact/ about/
├── logo/                       # official lockup + mark + circular badge, light + dark
└── icons/                      # archived PNG icon crops (unused, see docs)
docs/reference/                 # mockups, raw photos, asset manifest, decisions
```

## Page layouts

| Route | Layout |
|---|---|
| `/` | Bespoke section set |
| `/about-us` | About **and** Contact in one page: hero, anchor row, pillars, team, subsidiary, support grid, `#contact` panel + form, office + map |
| `/scheduled-operators`, `/nsop`, `/ato-gto`, `/special-projects` | `ServicePage` — blocks switch on what the content file declares |
| `/our-achievements` | Hero, stats, featured project, filterable grid, delivery steps, CTA |
| Home | Also previews the first three projects and links through to Our Achievements |
| `/cpl-atpl` | Recruitment layout (`sections/cpl`) |
| `/freighter-operations` | Template layout (`sections/freighter`), placeholder copy |

## Conventions

- **Nav is data.** Add an entry in [src/config/navigation.ts](src/config/navigation.ts) and a matching folder under `src/app`. `Navbar` (and the mobile sheet) render whatever the array holds.
- **Copy is data.** Text lives in `src/content`, never inline in a component.
- **Every component folder** exports through its own `index.ts`; folder-level barrels (`ui/index.ts`, `common/index.ts`) re-export the set.
- **Icons** go through `<Icon name="…" />` only, so the icon set swaps in one file. Names are typed in [src/types/nav.ts](src/types/nav.ts).
- **Service pages** render `<ServicePage service={…} />`; each block (highlights, prose, programmes, grid, CTA, contact strip) appears only if the content file provides it.
- **Routes** are referenced via `ROUTES` in [src/lib/constants.ts](src/lib/constants.ts), not string literals.

## Deploying

The site is **live at https://www.polarisaviation.in**, served from S3 behind
CloudFront, with the contact form on a Lambda. One command does the whole
deploy:

```sh
npm run deploy:aws
```

It reads the bucket, distribution and function name from the CloudFormation
stack `polaris-aviation` (account `619240106472`, `ap-south-1`), builds the
static export, pushes the Lambda, syncs to S3 and invalidates CloudFront. See
[deploy/aws-static/README.md](deploy/aws-static/README.md), and
[docs/HANDOVER.md](docs/HANDOVER.md) for the full picture including how to
verify a deploy actually landed.

Three other targets exist and are **not** in use:

| Folder | Status |
| --- | --- |
| [deploy/vercel](deploy/vercel/README.md) | superseded — was the plan before the AWS move |
| [deploy/ec2](deploy/ec2) | superseded — the first production host, now torn down |
| [deploy/cpanel](deploy/cpanel/README.md) | dormant fallback for PHP-only shared hosting (`BUILD_TARGET=static`) |

## Contact form delivery

Both forms (`ContactForm`, and `NewsletterForm` on Freighter Operations) POST to
`/api/contact`, which validates and then sends the enquiry through
[Resend](https://resend.com) via [src/lib/email.ts](src/lib/email.ts).

**Setup** — copy [.env.example](.env.example) to `.env.local` and fill in:

| Variable | Notes |
|---|---|
| `RESEND_API_KEY` | Required. From https://resend.com/api-keys. Without it the route answers `503` and the form says delivery is not configured — it never claims a false success. |
| `CONTACT_TO_EMAIL` | Where enquiries land. Falls back to `siteConfig.email`. |
| `CONTACT_FROM_EMAIL` | Blank uses Resend's shared `onboarding@resend.dev`, which **only delivers to the address that owns the Resend account** — fine for testing. For production, verify `polarisaviation.in` at https://resend.com/domains and set e.g. ` Polaris Aviation <website@polarisaviation.in>`. |

Restart `next dev` after editing `.env.local`.

**The email itself** — [email-template.ts](src/lib/email-template.ts) renders a
styled HTML enquiry plus a matching `text/plain` alternative.

Email HTML is not web HTML, so the rules there are deliberately different from
the rest of this codebase: table layout, every style inline, no CSS variables,
no flexbox/grid, no `rem`, and nothing load-bearing in a `<style>` block —
Outlook on Windows renders through Word and Gmail is unreliable about `<style>`.
`border-radius` is decorative only. Poppins cannot load in Gmail or Outlook, so
the stack leads with the geometric-sans faces those platforms do have.

The Polaris lockup travels as an **inline `cid:` attachment**
(`public/logo/polaris_lockup_email.png`, 28 KB) rather than an `<img>` URL,
because `data:` URIs are blocked by Gmail and Outlook, and a `cid:` attachment
does not depend on the image URL staying reachable. If that file cannot be read the template falls back to a type-set
wordmark, so a packaging quirk can never stop an enquiry sending —
`outputFileTracingIncludes` in [next.config.ts](next.config.ts) keeps it in the
function bundle.

Preview it while developing at **`/api/dev/email-preview`** (404s in
production); `?logo=0` shows the no-logo fallback, and `?name=`/`?message=` etc.
override the sample data.

**Behaviour**

- `replyTo` is the visitor's address, so replying in the inbox goes to them.
- Response codes: `422` field errors (rendered per field), `503` unconfigured,
  `502` provider failure, `400` malformed body. The provider's own error text is
  logged server-side only — the browser gets a neutral sentence.
- A honeypot field (`botField`) is hidden off-screen with `tabIndex={-1}`;
  submissions that fill it get a `200` and are discarded, so bots do not retry.
- Messages over 5,000 characters are rejected.

Not included: rate limiting (add it at the edge/host level), an auto-reply to
the sender, and storing submissions anywhere. Nothing is persisted — if the
Resend call fails, the enquiry is lost.

## Contact Us lives inside About Us

There is no `/contact-us` route. The two pages were merged, so About Us runs
who-we-are then how-to-reach-us, with an anchor row under the hero acting as a
table of contents.

- `ROUTES.contact` is `/about-us#contact`, so every "contact us" button across
  the site deep-links to that section. Never hard-code the path.
- `/contact-us` still 308-redirects to `/about-us#contact`
  ([next.config.ts](next.config.ts)), so old links and bookmarks survive.
- Each section carries `scroll-mt-28` to clear the 80px sticky navbar, and
  [ScrollToHash](src/components/layout/ScrollToHash.tsx) re-runs the jump once
  webfonts land — without it, arriving from another page landed at the top,
  because the router scrolls before the hero photo settles.

## One place for contact details

The phone, address and email are site chrome, so they live in
[Footer](src/components/layout/Footer/Footer.tsx) and appear on every page from
there. An earlier build also had a `ContactStrip` under most pages and a
`ClosingContactBar` on Scheduled Operators, which put the same three lines on
screen two or three times; both are deleted. Inner pages now close on the CTA
band alone.

The remaining repeats are content, not chrome, and are deliberate: the home
page's message form, the Contact page's Get In Touch panel, and the About page's
office card.

## Brand

The logo is the official  Polaris Aviation  lockup, extracted from the client's
brand PDF — see [docs/reference/README.md](docs/reference/README.md). Render it
only through [Logo](src/components/layout/Logo/Logo.tsx): `variant="inline"`
(navbar, sized by height) or `variant="stacked"` (footer, adds the tagline).
Light and dark variants are swapped by CSS, so nothing needs to know the theme.

App icons come from the same artwork via Next's file conventions —
`src/app/icon.png`, `apple-icon.png`, `favicon.ico`. Replacing them means
replacing those three files.

Note: the wordmark reads ** Polaris Aviation ** while `siteConfig.name` is still
"Polaris India" (page titles, metadata). That is deliberate — see the open
question in the milestone notes.

## Images

Photos live in `public/images/**` as JPEG, resampled to ~1400 px — see
[docs/reference/README.md](docs/reference/README.md) for why. When replacing one
with a real high-resolution original, just drop it in at the same path: nothing
in the code assumes the current dimensions.

The hero photo panels are `fill` + `object-cover` inside a diagonally clipped
box, so composition is controlled by how the source is cropped rather than by
`object-position` — a source narrower than its slot is scaled by width, which
makes horizontal `object-position` a no-op.

## Motion

Three primitives in [src/components/motion/](src/components/motion/) cover the whole
site: `Reveal` (fade/slide a block in the first time it enters the viewport),
`Stagger` (the same, one child at a time) and `CountUp` (stat numbers). They are
built on `useInView` + `useReducedMotion`, both of which read from external
stores so nothing sets state synchronously inside an effect.

Rules worth keeping:

- Markup is always server-rendered; only `opacity`/`transform` change, so text is
  in the DOM for crawlers, and a `<noscript>` rule in
  [src/app/layout.tsx](src/app/layout.tsx) forces everything visible without JS.
- `prefers-reduced-motion: reduce` skips every transition, the count-up, and the
  hover lift — verified with an emulated reduced-motion pass.
- Hover polish lives in CSS: `.lift` in [globals.css](src/app/globals.css) for
  cards, plus per-component `group-hover` rules for image zoom and the button
  icon nudge. No `transition-all` anywhere.

## Navbar

[Navbar](src/components/layout/Navbar/Navbar.tsx) is a fixed-height (80px) server
component; only the scroll rail is client-side. The logo sits on the left gutter
(`pl-5 → xl:pl-10`) at 44px, the 55% logo-to-bar ratio measured off the supplied
navbar mockups.

[NavRow](src/components/layout/Navbar/NavRow.tsx) shrinks to its content and sits
flush right while the items fit; when they overflow it scrolls, with the scrollbar
hidden and a fade on **only** the side that still has items off-screen. The active
item is centred by setting `scrollLeft` directly — `scrollIntoView` can drag the
whole document under a sticky header. Widths were checked at 1600/1440/1280/1100.

The active chip uses `--nav-active-bg`, not `--tint`: accent text on `--tint`
measures 4.00:1 in the dark theme, which fails AA. The shipped pairing is 4.96:1
light / 4.64:1 dark.
