import type { ServiceDetail } from "@/types";

/**
 * ⚠ NO MOCKUP SUPPLIED for Special Projects — the asset pack only contains its
 * card thumbnail. The page reuses the Scheduled Operators / NSOP layout with
 * placeholder copy so the route is live; fill these strings in when the content
 * is ready.
 */
export const specialProjects: ServiceDetail = {
  slug: "special-projects",
  title: "Special Projects",
  href: "/special-projects",
  icon: "tools",
  // The only Special Projects asset in the pack is a 97px card thumbnail, far
  // too small for a hero, so this borrows the home hero photo.
  // TODO: supply a Special Projects hero image.
  image: "/images/home/home_hero_runway.png",
  imageAlt: "Airliner lined up on the runway",
  excerpt: "Bespoke aviation projects and one-off approvals.",
  eyebrow: "Special Projects",
  heading: ["Special", "Projects"],
  accentLast: true,
  intro:
    "Bespoke aviation projects, one-off approvals and complex regulatory tasks handled end to end by the Polaris India team.", // TODO: confirm copy
  highlights: [
    {
      title: "Scoped With You",
      description: "Every project starts with a joint review of objectives, timelines and approvals.", // TODO
      icon: "clipboard-check",
    },
    {
      title: "Regulatory Ownership",
      description: "We carry the DGCA liaison and documentation load from kick-off to closure.", // TODO
      icon: "shield-check",
    },
    {
      title: "Delivered End to End",
      description: "One team through planning, submission, execution and hand-over.", // TODO
      icon: "handshake",
    },
  ],
  offerings: [],
  closing: {
    title: ["Have a project in mind?"],
    body: "Tell us what you need and we will map the compliance path for it.", // TODO
    ctaLabel: "Contact Us",
    icon: "phone-call",
  },
  contactStrip: true,
};
