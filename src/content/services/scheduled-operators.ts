import type { ServiceDetail } from "@/types";

/** Copy transcribed from docs/reference/page_screenshots/scheduled.png. */
export const scheduledOperators: ServiceDetail = {
  slug: "scheduled-operators",
  title: "Scheduled Operators",
  href: "/scheduled-operators",
  icon: "calendar",
  image: "/images/scheduled/scheduled_hero_airliner.jpg",
  excerpt: "DGCA compliance for scheduled air transport operations.",
  eyebrow: "Scheduled Operators",
  heading: ["The Best", "Compliance Solution"],
  // prev: "As a consultancy specializing in DGCA regulatory compliance,  Polaris Aviation can help you navigate through the intricacies of information and regulations available on the DGCA website. We provide expert guidance on interpreting regulations, preparing documentation, and ensuring that your operations align with the latest requirements and best practices set forth by the DGCA. If you have any specific questions or need further information about DGCA regulations, feel free to ask!"
  // Fixed: UK spelling, and dropped the "feel free to ask!" chat sign-off.
  intro:
    "As a consultancy specialising in DGCA regulatory compliance,  Polaris Aviation can help you navigate the intricacies of the information and regulations published on the DGCA website. We provide expert guidance on interpreting regulations, preparing documentation, and ensuring that your operations align with the latest requirements and best practices set out by the DGCA.",
  highlightsOverHero: true,
  highlights: [
    {
      title: "DGCA Expertise",
      description: "Deep understanding of DGCA regulations and requirements.",
      icon: "shield-check",
    },
    {
      title: "Compliance Assured",
      description: "End-to-end support for error-free compliance.",
      icon: "badge-check",
    },
    {
      title: "Trusted Partner",
      description: "Empowering operators with safety, reliability & confidence.",
      icon: "users",
    },
  ],
  about: {
    image: "/images/scheduled/scheduled_airport_lounge.jpg",
    imageAlt: "Airport terminal with an aircraft taking off beyond the glass",
    blocks: [
      {
        paragraphs: [
      "Scheduled air transport services refer to the regular and scheduled commercial operations that involve the transport of passengers, mail, or cargo by air. These services are governed by specific regulations to ensure safety, efficiency, and reliability. Operators engaged in these services must comply with various regulatory requirements set forth by the Directorate General of Civil Aviation (DGCA) in India.",
      "Key aspects of scheduled air transport services include obtaining an Air Operator Certificate (AOC), which is mandatory for any airline intending to operate scheduled flights. The DGCA provides detailed guidelines and requirements for the certification process, ensuring that operators meet the necessary safety and operational standards. In addition to certification, scheduled air transport operators must adhere to specific regulations regarding aircraft maintenance, crew licensing, and safety management systems. The DGCA also monitors the issue of tickets among price compliance with national and international aviation standards.",
        ],
      },
    ],
    footnote: {
      before: "For more detailed information, you can visit the DGCA's official website at ",
      linkLabel: "www.dgca.gov.in",
      linkHref: "https://www.dgca.gov.in",
      after:
        ". The changes are an ongoing process which require compliance in a time bound manner. Aviation is a dynamic environment with ever changing scenarios.",
    },
  },
  gridTitle: "Scheduled Air Transport Services",
  gridIcon: "plane",
  gridColumns: 4,
  offerings: [
    { title: "Aircraft Rules, 1937", icon: "scale" },
    { title: "Civil Aviation Requirements", icon: "clipboard-check" },
    { title: "AIP / AIC / Circulars Compliance", icon: "document" },
    { title: "CAP 3100 Compliance", icon: "shield-check" },
    { title: "Aircraft Approvals", icon: "badge-check" },
    { title: "Continuing Airworthiness", icon: "wrench" },
    { title: "Manuals Compliance", icon: "book-check" },
    { title: "Flight Safety and SMS", icon: "plane" },
    { title: "Special Operations", icon: "plane-takeoff" },
    { title: "Personnel Approvals and Training", icon: "user-round" },
    { title: "Proving Flight Readiness and Execution", icon: "clipboard-list" },
    { title: "Miscellaneous", icon: "folder" },
  ],
  closing: {
    title: ["Let's Ensure Your Operations Stay Compliant and Ahead."],
    body:
      "Tell us what you need approved and we will map the compliance path for it.",
    ctaLabel: "Contact Us",
    icon: "phone-call",
  },
};
