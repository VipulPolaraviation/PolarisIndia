import type { ServiceSummary } from "@/types";

/** Card strip order matches the reference design, left to right. */
export const services: ServiceSummary[] = [
  {
    slug: "scheduled-operators",
    title: "Scheduled Operators",
    href: "/scheduled-operators",
    icon: "calendar",
    image: "/images/thumbs/scheduled_operator_thumb.webp",
    excerpt: "DGCA compliance for scheduled air transport operations.",
  },
  {
    slug: "nsop",
    title: "Non Scheduled Operators",
    href: "/nsop",
    icon: "users",
    image: "/images/thumbs/nsop_thumb.webp",
    excerpt: "Regulatory guidance and operational support for NSOP holders.",
  },
  {
    slug: "freighter-operations",
    title: "Freighter Operations",
    href: "/freighter-operations",
    icon: "box",
    image: "/images/thumbs/freighter_thumb.webp",
    excerpt: "Cargo and freighter operations support end to end.",
  },
  {
    slug: "ato-gto",
    title: "ATO / GTO",
    href: "/ato-gto",
    icon: "cube",
    image: "/images/thumbs/ato_gto_thumb.webp",
    excerpt: "Aircraft and Ground Training Organisation programmes.",
  },
  // prev: the CPL / ATPL card — "Licence pathways for commercial and airline
  // transport pilots.", thumb /images/thumbs/cpl_atpl_thumb.jpg. Removed with
  // the route; the thumbnail image was deleted too.
];

export const getService = (slug: string): ServiceSummary | undefined =>
  services.find((service) => service.slug === slug);
