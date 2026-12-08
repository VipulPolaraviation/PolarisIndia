import type { ServiceDetail } from "@/types";

const nsopComplianceBody =
  "Non Scheduled Operators (NSOPs) play a vital role in connecting people and businesses with flexible, on-demand air services. To operate successfully, NSOPs must maintain strong DGCA compliance across operational approvals, documentation, aircraft and crew standards, safety management, and continuing airworthiness. At  Polaris Aviation , we help NSOPs build and sustain compliant, efficient and safe operations—so you can focus on delivering exceptional service.";

/** Copy transcribed from docs/reference/page_screenshots/nsop.png. */
export const nsop: ServiceDetail = {
  slug: "nsop",
  title: "Non Scheduled Operators",
  href: "/nsop",
  icon: "users",
  image: "/images/nsop/nsop_hero_private_jet.webp",
  imageAlt: "Business jet parked on the apron in front of an airport terminal",
  excerpt: "Regulatory guidance and operational support for NSOP holders.",
  eyebrow: "NSOP",
  heading: ["Non Scheduled", "Operators"],
  accentLast: true,
  intro:
    "Expert regulatory guidance and operational support for Non Scheduled Air Transport Operators to ensure full DGCA compliance, safety and seamless operations across India and beyond.",
  highlights: [
    {
      title: "Regulatory Expertise",
      description:
        "Deep understanding of DGCA requirements and industry best practices to keep your operations 100% compliant.",
      icon: "shield-check",
    },
    {
      title: "End-to-End Support",
      description:
        "From approvals and documentation to operations and audits, we partner with you at every stage of your NSOP journey.",
      icon: "users",
    },
    {
      title: "Safety First",
      description:
        "We help you embed a strong safety culture and SMS framework to protect your people, passengers and reputation.",
      icon: "trending-up",
    },
  ],
  about: {
    icon: "clipboard-check",
    blocks: [
      {
        heading: "Expert Guidance. Confident Operations.",
        // prev: "As a consultancy specializing in DGCA regulatory compliance,  Polaris Aviation can help you navigate through the intracasies of information and regulations available on the DGCA website. We provide expert guidance on interpreting regulations, preparing documentation, and ensuring that your operations align with the latest requirements and best practices set forth by the DGCA. If you have any specific questions or need further information about DGCA regulations, feel free to ask!"
        // Fixed: "intracasies" → "intricacies"; "specializing" → "specialising" (the
        // site is otherwise UK English); dropped the closing "feel free to ask!",
        // which is chat-reply phrasing rather than page copy.
        paragraphs: [
          "As a consultancy specialising in DGCA regulatory compliance,  Polaris Aviation can help you navigate the intricacies of the information and regulations published on the DGCA website. We provide expert guidance on interpreting regulations, preparing documentation, and ensuring that your operations align with the latest requirements and best practices set out by the DGCA.",
        ],
      },
      {
        heading: "Why Strong Compliance Matters for Non Scheduled Operators",
        paragraphs: [nsopComplianceBody],
      },
    ],
  },
  gridTitle: "Non Scheduled Air Transport Services",
  gridColumns: 6,
  offerings: [
    { title: "Aircraft Rules, 1937", icon: "scale" },
    { title: "Civil Aviation Requirements", icon: "document" },
    { title: "AIP / AIC / Circulars Compliance", icon: "clipboard-check" },
    { title: "Aircraft Approvals", icon: "badge-check" },
    { title: "Operational Approvals", icon: "map-pin-check" },
    { title: "Continuing Airworthiness", icon: "wrench" },
    { title: "Manuals Compliance", icon: "book-check" },
    { title: "Flight Safety and SMS", icon: "shield-check" },
    // prev: { title: "Special Operations", icon: "helicopter" },
    // NSOP carries CAP 3300; Scheduled Operators keeps its own CAP 3100 card.
    { title: "CAP 3300 Compliance", icon: "shield-check" },
    { title: "Personnel Approvals and Training", icon: "user-check" },
    { title: "Operational Readiness and Execution", icon: "clipboard-list" },
    { title: "Miscellaneous", icon: "ellipsis" },
  ],
  closing: {
    title: ["Need Expert Guidance for Your NSOP Operations?"],
    body:
      "Our team is ready to help you meet DGCA requirements efficiently and operate with confidence.",
    ctaLabel: "Contact Us",
    icon: "phone-call",
  },
};

