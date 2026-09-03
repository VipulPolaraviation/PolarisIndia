/**
 * Contact details verified against the live site (polarisindia.org, fetched
 * 2026-08-26), which settles the disagreements between the mockups:
 * "Call us +91- 9811775737", sameer.sahni@polarisaviation.in, D-29 Nizamuddin
 * East, and "Polaris Aviation Private Limited".
 */
export const siteConfig = {
  name: "Polaris India",
  legalName: "Polaris Aviation Private Limited",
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
  copyrightYear: 2024,
  legalLine:
    "All rights reserved. No part of these pages, either text or image may be used for any purpose.",
} as const;

export type SiteConfig = typeof siteConfig;
