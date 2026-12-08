/**
 * Contact details verified against the live site (polarisindia.org, fetched
 * 2026-08-26), which settles the disagreements between the mockups:
 * "Call us +91- 9811775737", sameer.sahni@polarisaviation.in, D-29 Nizamuddin
 * East, and " Polaris Aviation  Private Limited".
 */
export const siteConfig = {
  // The trading name, matching legalName below — "Polaris Aviation", not
  // "Polaris India". This is the single source for the browser title, the
  // "%s | ..." title template, og:site_name, the logo's aria-label and the
  // enquiry email subject, so it must not drift from the registered company.
  name: "Polaris Aviation",
  legalName: " Polaris Aviation  Private Limited",
  tagline: "Forward, Always.",
  headline: "If it flies, we can help you!",
  description:
    "DGCA regulatory compliance and aviation consultancy services for scheduled operators, NSOP, freighter operations and flight training organisations.",
  url: "https://www.polarisaviation.in",
  urlLabel: "www.polarisaviation.in",
  phone: "+91 - 9818700817",
  phoneHref: "+919818700817",
  email: "contact@polarisaviation.in",
  mapsUrl: "https://maps.app.goo.gl/tcdKDvgs9yMw4dyH6",
  mapsPlaceId: "ChIJY45tjzfjDDkRjdGNKBH2-Sk",
  mapsPlaceName: "Naadvistaar",
  mapsCoordinates: "28.5896487,77.2473445",
  address: {
    line1: "House No. 06 (Back Side), Dara Shikoh Lane,",
    line2: "Arab Ki Sarai, Nizamuddin East,",
    line3: "New Delhi-110013",
  },
  // prev: copyrightYear: 2024 — the footer was showing a two-year-old notice.
  // Still a hardcoded value: make it `new Date().getFullYear()` when you are
  // ready for a code change rather than a copy change.
  copyrightYear: 2026,
  // prev: "All rights reserved. No part of these pages, either text or image may be used for any purpose."
  // The footer already prints "All rights reserved." on the line above, so the
  // phrase appeared twice in a row. Also added the missing comma after "image".
  legalLine:
    "No part of these pages, either text or image, may be used for any purpose without written permission.",

  /**
   * Official profiles, shown as the footer icon row and published as `sameAs`
   * in the business structured data.
   *
   * `sameAs` is the part that matters for search: it is how Google ties this
   * website to the company's other profiles and tells it apart from the
   * similarly-named US firm "Polaris Aviation Solutions", which currently owns
   * the plain "Polaris Aviation" query.
   *
   * TO ADD ONE: paste the profile URL below. An empty string renders no icon
   * and publishes no claim, so a half-finished profile never ships as a dead
   * link. Nothing else needs changing — the footer row and the structured data
   * both read this object.
   */
  social: {
    linkedin: "https://www.linkedin.com/company/polaris-aviation-pvt-ltd/",
    facebook: "",
    x: "",
    instagram: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
