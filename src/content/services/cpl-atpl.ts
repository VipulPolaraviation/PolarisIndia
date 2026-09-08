import { siteConfig } from "@/config/site";
import type { IconName } from "@/components/ui/Icon/registry";

/**
 * The CPL/ATPL mockup is a recruitment page rather than a services page, so it
 * carries its own shape instead of ServiceDetail.
 * Source: docs/reference/page_screenshots/cpl_atpl.png
 */
export interface CplAtplContent {
  heading: string[];
  subheading: string;
  intro: { before: string; linkLabel: string; linkHref: string; after: string };
  ctaLabel: string;
  ctaHref: string;
  hero: { image: string; imageAlt: string };
  cards: { title: string[]; description: string; icon: IconName }[];
  banner: {
    title: string[];
    body: string;
    image: string;
    imageAlt: string;
  };
  websiteBand: { before: string; linkLabel: string; linkHref: string; after: string };
}

export const cplAtplContent: CplAtplContent = {
  heading: ["Polaris", "Aviation"],
  // prev: "Join the Polaris Family!!" — double exclamation reads as amateur on a
  // page aimed at professional licence candidates.
  subheading: "Join the Polaris Family",
  intro: {
    before: "Visit us at ",
    linkLabel: siteConfig.urlLabel,
    linkHref: siteConfig.url,
    after: " for more information.",
  },
  ctaLabel: "Click Here",
  ctaHref: siteConfig.url,
  hero: {
    image: "/images/cpl-atpl/cpl_atpl_hero_pilots_cockpit.jpg",
    imageAlt: "Two pilots at work in the flight deck",
  },
  cards: [
    {
      title: ["Your Journey", "Starts Here"],
      description:
        "Begin your aviation career with world-class training, experienced instructors and modern facilities.",
      icon: "graduation-cap",
    },
    {
      title: ["Join the", "Polaris Family"],
      description:
        "Be part of a passionate team dedicated to safety, excellence and the future of aviation.",
      icon: "users-round",
    },
  ],
  banner: {
    title: ["Take Off Towards", "a Brighter Future"],
    body:
      " Polaris Aviation  is committed to nurturing talent and building the next generation of skilled, confident and competent pilots.",
    image: "/images/cpl-atpl/cpl_atpl_future_pilot.jpg",
    imageAlt: "Pilot watching an aircraft climb away",
  },
  websiteBand: {
    before: "Visit us at",
    linkLabel: siteConfig.urlLabel,
    linkHref: siteConfig.url,
    after: "for more information.",
  },
};
