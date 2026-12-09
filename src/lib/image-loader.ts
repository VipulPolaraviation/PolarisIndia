import variants from "./image-variants.json";

/**
 * Custom next/image loader for the static export.
 *
 * The export has no image optimiser, so the widths are pre-built by
 * scripts/build-image-variants.mjs and listed in image-variants.json. Next
 * calls this once per entry in `deviceSizes`/`imageSizes` to assemble a srcset;
 * this maps each requested width to the nearest pre-built file at or above it.
 *
 * Replaces `images: { unoptimized: true }`, which suppressed the srcset
 * entirely and served one file to every screen — too small for a 2560px
 * display, far too large for a phone.
 *
 * Every URL carries the master's content hash. Images are cached for a long
 * time, and while the names were stable, replacing a photograph left anyone
 * who had the old one still seeing it: same URL, so no browser asked again.
 * A new picture now means a new URL.
 *
 * Anything with no entry (the logo lockups, the OG card) is passed through
 * untouched, so an unlisted image still renders.
 */
interface Entry {
  /** First 8 hex of the master's sha256. */
  h: string;
  /** Pre-built widths, ascending; the last is the master's own width. */
  w: number[];
}

const AVAILABLE: Record<string, Entry> = variants;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const entry = AVAILABLE[src];
  if (!entry || entry.w.length === 0) return src;

  // Smallest variant that still covers the requested width; the largest if the
  // request is bigger than anything we hold.
  const chosen = entry.w.find((w) => w >= width) ?? entry.w[entry.w.length - 1];

  const dot = src.lastIndexOf(".");
  return `${src.slice(0, dot)}-${entry.h}-w${chosen}${src.slice(dot)}`;
}
