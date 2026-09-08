# Reference material

Everything here is source material, not shipped code. `public/` holds the assets
the site actually uses.

| Path | What it is |
|---|---|
| `page_screenshots/` | The eight supplied mockups. Treated as the spec for each page. |
| `ui/` | Sidebar and light/dark toggle crops from the mockups. |
| `photos_raw/` | The asset pack's photos exactly as delivered, before cropping. |
| `asset_manifest.csv` | The pack's own manifest (source page + crop box per file). |
| `asset_pack_README.txt` | The pack's original README. |

## Asset decisions

1. **The pack's crops contain baked-in UI.** Most "photos" were cut straight out
   of the flattened mockups, so they carried headings, captions and even whole
   cards inside the image. Every one was re-cropped into `public/images/…`;
   the untouched originals stay in `photos_raw/`. The six `thumbs/*` files were
   crops of the *entire* service card (photo + icon + title + button), which is
   why the first build showed ghost text under each card.
2. **Scheduled Operators' hero needed three attempts.** Its source crop
   (`photos_raw/scheduled/scheduled_hero_aircraft_gate.png`, 403×514) has the
   mockup's heading text baked in at the left AND the whole white
   "DGCA EXPERTISE / COMPLIANCE ASSURED / TRUSTED PARTNER" card baked in from
   y≈221. The shipped crop is `(56, 0, 403, 203)` — the clean band above the
   card and right of the text. At 1.71:1 it also nearly matches the hero photo
   slot, so almost no further cropping happens at render time and the aircraft
   is not over-zoomed.
3. **The PNG icons are not used in the UI.** `public/icons/` holds all 40 icon
   crops, but they are opaque (no alpha), 40–90 px, and carry their own
   background, so they cannot sit on a tinted circle or survive dark mode.
   Icons render as vectors instead — see `src/components/ui/Icon/registry.ts`.
   Twenty-four grid icons (Aircraft Rules, CAP 3100, …) were never in the pack
   at all.
4. **The logo now comes from the client's own brand PDF, not the mockups.**
   `AAI ATLAS by  Polaris Aviation .pdf` carries the official lockup as an
   embedded 923×270 JPEG; it was extracted to
   `brand/polaris_aviation_lockup_source.jpg` and keyed to transparency for
   `public/logo/polaris_lockup_{light,dark}.png`. The dark variant recolours
   everything right of the arrow to near-white — keying on hue instead left the
   starburst's dark aperture ring as a smudge on dark backgrounds. Crop is to the
   artwork, not the alpha bbox: the starburst's halo spans the full frame height,
   so an auto-trim left ~36% empty and made the wordmark render small.
   `polaris_badge.png` and the app icons (`src/app/icon.png`, `apple-icon.png`,
   `favicon.ico`) are composed from the arrow mark on a white disc with a
   hairline ring, matching the circular badge the client supplied.
   The earlier mockup-derived files (`polaris_logo*`, `polaris_word*`) are gone.

5. **(superseded) The logo was opaque and stacked.** `polaris_logo_{light,dark}.png` were
   derived from `logo/polaris_logo.png` by keying out the white background and,
   for dark mode, flipping the ink while keeping the blue mark. The pack only
   has the vertical sidebar lockup, so the navbar needs a wide one: the mark and
   the "POLARIS" wordmark were split out (`polaris_mark_*`, `polaris_word_*`)
   and the tagline is set as live text, because its crop is ~10 px tall and
   blurs at any usable size.
6. **Every large photo is resampled, and shipped as JPEG.** The pack's crops are
   300–500 px wide, so `next/image` could not build retina variants — it never
   upscales a source, so CSS was stretching a 386 px file across an 835 px slot
   (1670 device px on a 2× screen). Each photo used at size was therefore
   resampled once to ~1400 px with LANCZOS plus a light unsharp mask and saved as
   quality-90 progressive JPEG (`public/images/**/*.jpg`); the browser now
   downsamples instead of upsampling, which is visibly cleaner even though no
   real detail was added. Originals remain in `photos_raw/`. Card thumbnails,
   the map and the two tower cutouts went through the same pass at smaller
   targets. `logo/` stays PNG — it needs alpha.
7. **Scheduled Operators' hero is the airliner shot, not the gate shot.** The
   gate photo's only clean band was 347×203 and never contained a whole
   aircraft. Merging Contact into About freed up `contact_hero_aircraft`, so the
   hero is now re-derived from that original at `(169, 60, 486, 286)` — the left
   inset puts the airframe left of centre so the hero's glass panel lands on the
   wing and skyline instead of the nose.
8. **Photos are low resolution.** The mockups are 941 px wide, so the largest
   photo in the pack is 427 px after cropping and the card thumbnails are
   77–119 px. They upscale on desktop and look soft. Replacing them with
   full-resolution originals is the single biggest visual win available.

## Content sources

Two live sources now outrank the mockups:

- **polarisindia.org** (fetched 2026-08-26, raw HTML — it is a static Nicepage
  export, so all copy is server-delivered). This supplied the full "Why Polaris"
  pillar text now in `src/content/home.ts`, and settled the contact details.
  It also carries real body copy for Scheduled Operators, NSOP and ATO/GTO, and
  confirms that its own Freighter Operations and Special Projects pages are
  unfinished templates — so those placeholders are not a gap in this rebuild.
- **The four private repositories** behind Our Achievements. All are private;
  their READMEs were read once with the client's explicit authorisation and the
  clones deleted. Cards carry purpose only — no stacks, metrics, contributors,
  architecture, or unshipped features — and no links, since the URLs 404 for
  visitors.

## Content conflicts in the mockups

The live site is the source of truth. Where the mockups disagree:

| Field | Used | Rejected |
|---|---|---|
| Address | Gate No. 6, **D-29**, Block D, **Nizamuddin East**, New Delhi-110013 | D-23 · "Naurangidass, Rana Delhi" (home) · "Naurangidas Rara" (scheduled) · "Narainaidas, Rana Delhi" (ATO/GTO) · "Nanalramgari East" (about) |
| Phone | **+91 - 9811775737** — confirmed on the live site ("Call us +91- 9811775737"). An earlier build shipped 9811775337 from the Contact Us mockup; that was wrong. | 9811775337 (Contact Us, Scheduled Operators mockups) |
| Email | sameer.sahni@polarisaviation.in | sameershahi@ (home) · sameer.shahi@ (scheduled) · sameersahni@ (ATO/GTO) |
| Legal name |  Polaris Aviation  Private Limited | "Polaris **Aviaion** Private Limited" (home footer typo) |

Other deliberate deviations:

- **Navigation.** Six mockups use a left sidebar, two (NSOP, CPL/ATPL) use a top
  navbar. The top navbar was chosen, per the client's instruction, and is used on
  every page.
- **"Miscellenious"** on the NSOP grid is spelled "Miscellaneous", as on the
  Scheduled Operators grid.
- **Freighter Operations** was supplied as an unfinished template: "Sample
  text…", "Gifts", "No Coding", "3045 10 Sunrise Avenue", lorem ipsum. The
  layout is reproduced, and every placeholder string is marked `TODO` in
  `src/content/services/freighter-operations.ts`.
- **Special Projects** has no mockup — only a card thumbnail. It reuses the
  shared service layout with placeholder copy and a borrowed hero photo.
- **Dark mode** has no mockup. The toggle exists in every mockup, so the dark
  palette was derived from the light one in `src/app/globals.css`.
