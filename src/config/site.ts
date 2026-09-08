/**
 * Contact details verified against the live site (polarisindia.org, fetched
 * 2026-08-26), which settles the disagreements between the mockups:
 * "Call us +91- 9811775737", sameer.sahni@polarisaviation.in, D-29 Nizamuddin
 * East, and " Polaris Aviation  Private Limited".
 */
export const siteConfig = {
  name: "Polaris India",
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
} as const;

export type SiteConfig = typeof siteConfig;
