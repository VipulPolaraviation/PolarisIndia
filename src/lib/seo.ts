import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/**
 * Per-page metadata, built in one place.
 *
 * WHY A HELPER RATHER THAN FIELDS ON EACH PAGE
 *
 * Next merges metadata from layout to page **shallowly**: a page that declares
 * `openGraph` replaces the layout's whole `openGraph` object rather than
 * merging into it. That is how /it-solution/polaris-co-pilot silently lost its
 * `og:site_name` — it set four openGraph fields and the other two vanished.
 *
 * The matching trap is the opposite one: a page that declares NOTHING inherits
 * the layout's values, so a site-wide `alternates: { canonical: "/" }` made
 * four service pages claim to be duplicates of the homepage, which asks Google
 * to drop them from the index.
 *
 * Both failures are silent in the browser and only show up in a crawl. So the
 * rule here is: every page calls this, and this always returns a COMPLETE
 * openGraph and twitter block plus a self-referencing canonical. Nothing is
 * left to inheritance.
 *
 * The layout therefore sets no `alternates` and no `openGraph.url`.
 */

/** Site-wide share card. Pages may pass their own. */
export const DEFAULT_OG_IMAGE = {
  url: "/images/og/polaris-aviation-og.jpg",
  width: 1200,
  height: 630,
  alt: "Polaris Aviation — DGCA regulatory compliance and aviation consultancy for Indian operators",
} as const;

export interface OgImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface PageMetadataOptions {
  /** Route path, leading slash, no trailing slash. The canonical and og:url. */
  path: string;
  /** Page title WITHOUT the " | Polaris Aviation" suffix; the template adds it. */
  title: string;
  description: string;
  /** Set for the homepage, which carries the brand itself and skips the template. */
  absoluteTitle?: boolean;
  image?: OgImage;
  /** Keep a page out of the index (used by the 404 route). */
  noindex?: boolean;
}

/**
 * Business identity for search engines, rendered once in the root layout.
 *
 * ProfessionalService is a LocalBusiness subtype, which is what a consultancy
 * with a staffed office is. Everything here already existed in
 * src/config/site.ts; none of it is invented.
 *
 * The address is spelled out rather than assembled from `siteConfig.address`:
 * those three lines are formatted for display (they carry trailing commas and
 * split mid-component), and a structured record needs the parts separated
 * properly. Keep the two in step if the office moves.
 *
 * `legalName` is whitespace-normalised because the config value has a leading
 * space and a double space inside it. That typo is left alone in the config so
 * the rendered footer is untouched, but it must not reach structured data.
 */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  legalName: siteConfig.legalName.replace(/\s+/g, " ").trim(),
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: siteConfig.phoneHref,
  email: siteConfig.email,
  image: `${siteConfig.url}${DEFAULT_OG_IMAGE.url}`,
  logo: `${siteConfig.url}/logo/polaris_lockup_light.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "House No. 06 (Back Side), Dara Shikoh Lane, Arab Ki Sarai",
    addressLocality: "Nizamuddin East, New Delhi",
    addressRegion: "Delhi",
    postalCode: "110013",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: Number(siteConfig.mapsCoordinates.split(",")[0]),
    longitude: Number(siteConfig.mapsCoordinates.split(",")[1]),
  },
  areaServed: { "@type": "Country", name: "India" },
  // Links the record to the Google Maps listing for the same office.
  hasMap: siteConfig.mapsUrl,
  /**
   * The company's own profiles elsewhere. This is the field Google uses to
   * join a website to a business's other presences, and it is the main lever
   * available against the similarly-named US firm that currently holds the
   * plain "Polaris Aviation" query. Only populated entries are claimed —
   * asserting a profile that does not exist would be a false claim about the
   * business, so blanks are filtered rather than guessed.
   */
  sameAs: Object.values(siteConfig.social).filter((url) => url.length > 0),
  knowsAbout: [
    "DGCA regulatory compliance",
    "Air Operator Certification",
    "Non-Scheduled Operator Permit (NSOP)",
    "Freighter and air cargo operations",
    "Approved Training Organisation (ATO)",
    "Continuing airworthiness",
  ],
} as const;

export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle = false,
  image = DEFAULT_OG_IMAGE,
  noindex = false,
}: PageMetadataOptions): Metadata {
  // og:title has no template applied to it, so spell out the full string.
  const socialTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
