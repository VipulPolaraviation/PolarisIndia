import type { IconName } from "@/components/ui/Icon/registry";

/**
 * ⚠ PLACEHOLDER COPY.
 * The Freighter Operations mockup was supplied as an unfinished template: the
 * body text, feature names, address and opening hours are all filler from the
 * design tool ("Sample text…", "Gifts", "No Coding", "3045 10 Sunrise Avenue").
 * The layout below matches the mockup exactly; every string marked TODO needs
 * real copy from Polaris before this page goes live.
 * Source: docs/reference/page_screenshots/freighter.png
 */
const SAMPLE =
  "Sample text. Click to select the text box. Click again or double click to start editing the text.";

export interface FreighterContent {
  eyebrow: string;
  heading: string[];
  intro: string;
  ctaLabel: string;
  ctaHref: string;
  hero: { image: string; imageAlt: string };
  about: {
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  features: { title: string; sectionSubtitle: string; items: { title: string; description: string; icon: IconName }[] };
  quote: { text: string; image: string; imageAlt: string };
  contact: {
    title: string;
    subtitle: string;
    address: string[];
    hours: string[];
    email: string;
    termsLabel: string;
    submitLabel: string;
  };
}

export const freighterContent: FreighterContent = {
  // prev: eyebrow: "About Company"
  //       heading: ["We strive to go", "all the way for", "our customers"]
  //       intro: "We are going all the way to meet our customers' demands, pushing the boundaries to connect and simplify their supply chain."
  // That was generic logistics copy from the design template: it never mentioned
  // aviation, cargo approvals or the DGCA, so this page read as a different
  // company from the other eight. Reworded to the same voice as NSOP/Scheduled.
  // Revert freely if Polaris prefers the original marketing line.
  eyebrow: "Freighter Operations",
  heading: ["Cargo operations,", "cleared for", "departure"],
  intro:
    "From aircraft and operational approvals to manuals, crew standards and continuing airworthiness, we take freighter operators through DGCA compliance and keep them there.",
  // prev: ctaLabel: "Button", // TODO: real label
  // This one is LIVE — it renders in the Freighter Operations hero.
  ctaLabel: "Talk to Our Cargo Team",
  ctaHref: "/contact-us",
  hero: {
    image: "/images/freighter/freighter_hero_cargo_aircraft.jpg",
    imageAlt: "Freighter aircraft loading cargo pallets through the nose door",
  },
  about: {
    title: "About Us",
    // TODO: replace lorem ipsum with the real freighter operations description
    body: "Paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur id suscipit ex. Suspendisse rhoncus laoreet purus quis elementum. Phasellus sed efficitur dolor, eu ultrices sapien. Quisquam fringilla sit amet dolor commodo efficitur. Aliquam et sem odio. In ullamcorper nisl nunc, et molestie ipsum iaculis sit amet.",
    // prev: ctaLabel: "Button", // TODO: real label
    // Not rendered today (FreighterAbout is unused), but no placeholder should
    // sit one import away from a live page.
    ctaLabel: "Read More",
    ctaHref: "/contact-us",
    image: "/images/freighter/freighter_about_aircraft.jpg",
    imageAlt: "Cargo pallets beside a freighter at sunset",
  },
  features: {
    title: "Key Features",
    sectionSubtitle: SAMPLE, // TODO
    items: [
      { title: "Gifts", description: SAMPLE, icon: "gift" }, // TODO
      { title: "Approach", description: SAMPLE, icon: "bullseye" }, // TODO
      { title: "500+ Sites", description: SAMPLE, icon: "globe" }, // TODO
      { title: "Quality", description: SAMPLE, icon: "award" }, // TODO
      { title: "Design", description: SAMPLE, icon: "pen" }, // TODO
      { title: "No Coding", description: SAMPLE, icon: "code" }, // TODO
    ],
  },
  quote: {
    // TODO: replace design-tool boilerplate with a real Polaris statement
    text: "Differentiate, observe, and analyze trends that make us understand what the new benchmarks of creating beautiful designs are.",
    image: "/images/freighter/freighter_quote_cargo.jpg",
    imageAlt: "Netted cargo pallet on the apron",
  },
  contact: {
    title: "Contact us",
    subtitle: "Join our newsletter",
    address: ["3045 10 Sunrise Avenue,", "123-456-7890"], // TODO: use the real Polaris address
    hours: ["Mon – Fri: 9:00 am – 8:00 pm,", "Sat – Sun: 9:00 am – 10:00 pm"], // TODO
    email: "contactus@csbnyc.com", // TODO: use the real Polaris address
    termsLabel: "I accept the Terms of Service",
    submitLabel: "Submit",
  },
};
