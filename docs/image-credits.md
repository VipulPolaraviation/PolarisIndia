# Image credits and provenance

Every photograph on the site, where it came from, and where it is used.

## Licence

All 2026-12-08 photographs come from **Pexels** under the
[Pexels licence](https://www.pexels.com/license/): free for commercial use,
no attribution required, modification permitted. This file is kept as an
internal record, not a legal obligation — nothing here has to be rendered on
the site.

Every photograph on the site is now Pexels-licensed. The last CC BY-SA image
(a Wikimedia freighter shot) was retired: it required attribution, and its
aircraft ran off the right edge of the original frame, so no crop could show
the whole thing.

**Not used:** iStockphoto and Shutterstock. Their downloads without a purchased
licence are watermarked comps, and unlicensed use of Getty/iStock imagery is
the most actively enforced kind of stock-photo claim. If a specific picture
from either is wanted, buy the licence and drop the file in — the wiring here
does not change.

## Sourcing method

Originals were fetched unresized (`images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg`,
4000–9940 px wide), then cropped to each slot with `sharp` using the `attention`
strategy and encoded as WebP at quality 88. Nothing is upscaled: the target box
is clamped to the source's own pixel count.

## Indian aircraft

Seven slots carry Indian carriers and airports — IndiGo, Air India, SpiceJet,
Akasa Air, and Mumbai's Terminal 2 — because the firm's clients are Indian
operators and a DGCA consultancy showing only foreign liveries reads wrong.

The remaining photographs are not Indian, and that is a limit of the source
rather than a choice. Pexels has exactly one Indian freighter (the IndiGo
CarGo A321F now on the hero) and no Indian business jet, ground-handling or
flight-training photograph at all — both were checked by reading the search
listings, not guessed. Those slots (NSOP, ATO/GTO, IT Solutions, and the two
secondary Freighter images) keep the best available picture.

Wikimedia Commons does have Indian freighters — Blue Dart's Boeing 757s, a
SpiceJet 737 BDSF — but every one is CC BY-SA, which requires a visible credit
on the site. That is a deliberate trade-off left untaken: adding a credit line
would mean adding text to the page.

Liveries are illustrative. No image asserts a client relationship.

## Heroes are clipped, so the subject needs margin

The three heroes that use a diagonal `clip-path` need a photograph where the
aircraft sits clear of the left wedge *and* off the right edge. The wedge is
**12%** on Home (`Hero.tsx`, `w-[62%]`) and **16%** on About and Contact
(`PageHero.tsx`, `w-[55%]`), tapering to nothing at the bottom — so the margin
a photo needs depends on how far down the aircraft sits.

Check a candidate by drawing the wedge over the master at a FIXED width. Do not
judge it from a contact sheet that letterboxes: the black bars read as margin
in the photo and a picture whose aircraft reaches the frame edge looks fine
when it is not. Pictures where the aircraft spans the whole frame cannot work there: crop
one way and the nose goes, crop the other and the tail does, and padding the
side only moves the problem. Check a candidate with the wedge drawn on before
using it.

## The cropping rule

Each master is cut to **the narrowest aspect its slot ever renders at**,
measured in a real browser at 1440px, 1920px and 2560px wide (the figures are
in the table below, per slot).

Narrowest, not average. `object-cover` fills the box and discards the overflow
on one axis. If the master is *wider* than the box, it discards the **sides** —
and every subject here is an aircraft photographed side-on, so the sides are
the nose and the tail. That is what cut the nose off the NSOP jet. If the
master is at or below the narrowest box, the overflow is always vertical, where
there is only sky and tarmac to lose.

Two slots cannot satisfy this with a crop at all, because they are portrait on
desktop and landscape on mobile: `freighter_about_747f` (0.90 vs 2.19). That one
is composed instead — the whole frame letterboxed at 92% width over a blurred
copy of itself — so no edge can ever clip the aircraft.

Positioning is `centre` for whole-aircraft subjects, so the crop window cannot
drift off the subject; `attention` only where framing matters more than
completeness (cockpit interiors, the service thumbnails).

## Responsive variants

`scripts/build-image-variants.mjs` renders every master at the widths in
`next.config.ts` (`deviceSizes` + `imageSizes`) and writes
`src/lib/image-variants.json`. `src/lib/image-loader.ts` is a custom
`next/image` loader that points each `srcset` entry at the matching file.

This replaced `images: { unoptimized: true }`, which did more than skip the
optimiser — it suppressed the `srcset` entirely, so **one file went to every
screen**. The home hero was 823 KB whether you opened it on a 2560px monitor or
a phone. It is now 26 KB at 512w and the full master only where that resolution
can be shown.

The file at a referenced path is always the **largest** variant, so nothing is
duplicated and no path can break. `npm run images:variants` rebuilds them;
`build-s3.mjs` runs the script with `--check` and refuses to ship a stale
manifest, because a missing width would 404 in a `srcset`.

## The images

| File | Rendered on | Pexels ID |
| --- | --- | --- |
| `home/home_hero_runway.webp` | `/` hero, slide 1 | 35930669 |
| `home/home_airliner_misty.webp` | `/` hero, slide 2; also the OG share card | 38019295 |
| `home/home_mission_aircraft.webp` | `/` Our Mission card | 34002439 |
| `thumbs/scheduled_operator_thumb.webp` | `/` services strip | 34958778 |
| `thumbs/nsop_thumb.webp` | `/` services strip | 14983522 |
| `thumbs/freighter_thumb.webp` | `/` services strip | 35424560 |
| `thumbs/ato_gto_thumb.webp` | `/` services strip | 14186727 |
| `about/about_hero_airliner.webp` | `/about-us` hero | 31427930 |
| `ato-gto/ato_gto_hero_airstair.webp` | `/ato-gto` hero, slide 1 | 26604367 |
| `ato-gto/ato_gto_simulator.webp` | `/ato-gto` hero, slide 2 | 3862143 |
| `ato-gto/ato_cockpit_training.webp` | `/ato-gto` ATO programme | 9293261 |
| `ato-gto/gto_ground_training_room.webp` | `/ato-gto` GTO programme | 15189552 |
| `contact/contact_hero_aircraft.webp` | `/contact-us` hero | 38867981 |
| `it-solutions/it_solution_hero_flightdeck.webp` | `/it-solution` hero, slide 1 | 14200682 |
| `it-solutions/it_solution_ops_team.webp` | `/it-solution` hero, slide 2 | 256219 |
| `nsop/nsop_hero_private_jet.webp` | `/nsop` hero, slide 1 | 12366198 |
| `nsop/nsop_apron_fleet.webp` | `/nsop` hero, slide 2 | 236070 |
| `scheduled/scheduled_hero_airliner.webp` | `/scheduled-operators` hero, slide 1 | 14694761 |
| `scheduled/scheduled_ground_ops.webp` | `/scheduled-operators` hero, slide 2 | 16108906 |
| `scheduled/scheduled_airport_lounge.webp` | `/scheduled-operators` about column | 19528200 |
| `freighter/freighter_about_ai777.webp` | `/freighter-operations` about column | 31714255 |
| `freighter/freighter_hero_indigo_cargo.webp` | `/freighter-operations` hero | 31447108 |

## The one rule to keep

**No image may render in two places.** Before adding one, check:

```sh
grep -rhoE '/images/[A-Za-z0-9_./-]+\.(jpg|jpeg|png|webp)' src/ \
  | sort | uniq -c | awk '$1>1'
```

Pairs are expected only where one page declares the same hero twice — once in
`src/config/hero-images.ts` (the carousel) and once as the non-carousel
fallback in its content file. Anything else is a genuine duplicate.
