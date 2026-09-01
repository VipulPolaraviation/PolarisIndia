import type { ServiceSummary } from "@/types";

/** Card strip order matches the reference design, left to right. */
export const services: ServiceSummary[] = [
  {
    slug: "scheduled-operators",
    title: "Scheduled Operators",
    href: "/scheduled-operators",
    icon: "calendar",
    image: "/images/thumbs/scheduled_operator_thumb.jpg",
    excerpt: "DGCA compliance for scheduled air transport operations.",
  },
  {
    slug: "nsop",
    title: "Non Scheduled Operators",
    href: "/nsop",
    icon: "users",
    image: "/images/thumbs/nsop_thumb.jpg",
    excerpt: "Regulatory guidance and operational support for NSOP holders.",
  },
  {
    slug: "freighter-operations",
    title: "Freighter Operations",
    href: "/freighter-operations",
    icon: "box",
    image: "/images/thumbs/freighter_thumb.jpg",
    excerpt: "Cargo and freighter operations support end to end.",
  },
  {
    slug: "special-projects",
    title: "Special Projects",
    href: "/special-projects",
    icon: "tools",
    image: "/images/thumbs/special_projects_thumb.jpg",
    excerpt: "Bespoke aviation projects and one-off approvals.",
  },
  {
    slug: "ato-gto",
    title: "ATO / GTO",
    href: "/ato-gto",
    icon: "cube",
    image: "/images/thumbs/ato_gto_thumb.jpg",
    excerpt: "Aircraft and Ground Training Organisation programmes.",
  },
  {
    slug: "cpl-atpl",
    title: "CPL / ATPL",
    href: "/cpl-atpl",
    icon: "badge",
    image: "/images/thumbs/cpl_atpl_thumb.jpg",
    excerpt: "Licence pathways for commercial and airline transport pilots.",
  },
];

export const getService = (slug: string): ServiceSummary | undefined =>
  services.find((service) => service.slug === slug);
