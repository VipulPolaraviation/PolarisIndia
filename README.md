# Polaris India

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
- [ ] M4 — Contact form delivery (SMTP/CRM), SEO, analytics.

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
│   ├── contact-us/
│   ├── about-us/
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
│   │   ├── contact/            # GetInTouch, LocationMap, SupportGrid
│   │   ├── about/              # AboutTeam, SubsidiaryBand, OfficeAndContact
│   │   ├── achievements/       # Our Achievements: grid, filters, featured, steps
│   │   ├── cpl/                # CPL/ATPL recruitment page
│   │   ├── freighter/          # Freighter Operations template page
│   │   └── shared/             # PageHero, CTABand, ClosingContactBar, ContactStrip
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
├── logo/                       # full lockup + split mark/wordmark, light + dark
└── icons/                      # archived PNG icon crops (unused, see docs)
docs/reference/                 # mockups, raw photos, asset manifest, decisions
```

## Page layouts

| Route | Layout |
|---|---|
| `/`, `/contact-us`, `/about-us` | Bespoke section sets |
| `/scheduled-operators`, `/nsop`, `/ato-gto`, `/special-projects` | `ServicePage` — blocks switch on what the content file declares |
| `/our-achievements` | Hero, stats, featured project, filterable grid, delivery steps, CTA |
| `/cpl-atpl` | Recruitment layout (`sections/cpl`) |
| `/freighter-operations` | Template layout (`sections/freighter`), placeholder copy |

## Conventions

- **Nav is data.** Add an entry in [src/config/navigation.ts](src/config/navigation.ts) and a matching folder under `src/app`. `Navbar` (and the mobile sheet) render whatever the array holds.
- **Copy is data.** Text lives in `src/content`, never inline in a component.
- **Every component folder** exports through its own `index.ts`; folder-level barrels (`ui/index.ts`, `common/index.ts`) re-export the set.
- **Icons** go through `<Icon name="…" />` only, so the icon set swaps in one file. Names are typed in [src/types/nav.ts](src/types/nav.ts).
- **Service pages** render `<ServicePage service={…} />`; each block (highlights, prose, programmes, grid, CTA, contact strip) appears only if the content file provides it.
- **Routes** are referenced via `ROUTES` in [src/lib/constants.ts](src/lib/constants.ts), not string literals.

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
