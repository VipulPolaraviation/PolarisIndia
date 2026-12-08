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
 * Anything with no entry (the logo lockups, the OG card) is passed through
 * untouched, so an unlisted image still renders.
 */
const AVAILABLE: Record<string, number[]> = variants;

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const widths = AVAILABLE[src];
  if (!widths || widths.length === 0) return src;

  // Smallest variant that still covers the requested width; the largest if the
  // request is bigger than anything we hold.
  const chosen = widths.find((w) => w >= width) ?? widths[widths.length - 1];

  // The top of the ladder IS the file at `src` — no duplicate is written.
  if (chosen === widths[widths.length - 1]) return src;

  const dot = src.lastIndexOf(".");
  return `${src.slice(0, dot)}-w${chosen}${src.slice(dot)}`;
}
