/**
 * Builds the site-wide social share card at
 * public/images/og/polaris-aviation-og.jpg (1200x630).
 *
 * Why this exists: before it, only /it-solution/polaris-co-pilot declared an
 * `og:image`. Every other page shared as a bare text link with no preview —
 * which matters most on WhatsApp, where business links in India mostly travel.
 *
 * The card is a darkened hero photograph with the light-ink lockup and a short
 * line of positioning copy. Text is drawn as an SVG overlay rather than with a
 * font file, so it renders through sharp's own rasteriser with no extra
 * dependency; the faces fall back to whatever the system provides, which is
 * acceptable for a 1200x630 card seen at thumbnail size.
 *
 *   node scripts/build-og-image.mjs
 *
 * Re-run it if the hero photograph, the logo or the positioning line changes.
 * The output is committed, so a normal build does not regenerate it.
 */
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

const W = 1200;
const H = 630;

const root = process.cwd();
const outDir = path.join(root, "public", "images", "og");
const outFile = path.join(outDir, "polaris-aviation-og.jpg");

// Kept in step with heroImageSets.home[1] in src/config/hero-images.ts, so
// the share card shows a photograph that is actually on the site.
// prev: generated-heroes/home-aviation-hero.webp (the AI-rendered hero, retired).
const HERO = path.join(root, "public", "images", "home", "home_airliner_misty.webp");
// The "dark" lockup is the light-ink one, for dark backgrounds.
const LOGO = path.join(root, "public", "logo", "polaris_lockup_dark.png");

mkdirSync(outDir, { recursive: true });

// Scrim: dark on the left where the text sits, clearing toward the right so the
// aircraft stays readable.
const scrim = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
     <defs>
       <linearGradient id="g" x1="0" y1="0" x2="1" y2="0.35">
         <stop offset="0"    stop-color="#050b16" stop-opacity="0.94"/>
         <stop offset="0.55" stop-color="#050b16" stop-opacity="0.78"/>
         <stop offset="1"    stop-color="#050b16" stop-opacity="0.42"/>
       </linearGradient>
     </defs>
     <rect width="${W}" height="${H}" fill="url(#g)"/>
     <rect x="0" y="${H - 8}" width="${W}" height="8" fill="#0658f5"/>
   </svg>`,
);

const text = Buffer.from(
  `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
     <style>
       .h { font-family: 'Poppins','Helvetica Neue',Helvetica,Arial,sans-serif;
            font-weight: 700; font-size: 58px; fill: #ffffff; }
       .s { font-family: 'Inter','Helvetica Neue',Helvetica,Arial,sans-serif;
            font-weight: 400; font-size: 27px; fill: #c8d6ef; }
       .k { font-family: 'Poppins','Helvetica Neue',Helvetica,Arial,sans-serif;
            font-weight: 600; font-size: 19px; fill: #6ea4f5; letter-spacing: 3.4px; }
     </style>
     <text class="k" x="86" y="232">DGCA REGULATORY COMPLIANCE</text>
     <text class="h" x="86" y="312">Aviation consultancy</text>
     <text class="h" x="86" y="382">for Indian operators</text>
     <text class="s" x="86" y="446">Scheduled · NSOP · Freighter · ATO/GTO</text>
     <text class="s" x="86" y="486">polarisaviation.in</text>
   </svg>`,
);

const logo = await sharp(LOGO).resize({ width: 330 }).toBuffer();

await sharp(HERO)
  .resize(W, H, { fit: "cover", position: "attention" })
  .composite([
    { input: scrim, top: 0, left: 0 },
    { input: logo, top: 92, left: 86 },
    { input: text, top: 0, left: 0 },
  ])
  // JPEG over PNG: this is a photograph, and a preview crawler fetches it
  // on every first share. 547 KB as PNG against ~90 KB here, same result.
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(outFile);

const kb = (statSync(outFile).size / 1024).toFixed(0);
console.log(`✓ public/images/og/polaris-aviation-og.jpg  ${W}x${H}  ${kb} KB`);
