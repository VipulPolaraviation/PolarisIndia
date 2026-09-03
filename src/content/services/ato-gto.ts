import type { ServiceDetail } from "@/types";

/** Copy transcribed from docs/reference/page_screenshots/ato_gto.png. */
export const atoGto: ServiceDetail = {
  slug: "ato-gto",
  title: "ATO / GTO",
  href: "/ato-gto",
  icon: "cube",
  image: "/images/ato-gto/ato_gto_hero_business_jet.jpg",
  imageAlt: "Business jet parked with the airstair down",
  excerpt: "Aircraft and Ground Training Organisation programmes.",
  eyebrow: "ATO/GTO",
  heading: ["Aircraft Training &", "Ground Training", "Organization"],
  accentFrom: 2,
  intro:
    "Comprehensive training programs and operational support for aviation professionals and organizations, ensuring safety, compliance, and excellence in aviation operations.",
  highlights: [
    {
      title: "Expert Instructors",
      description:
        "Our team of experienced instructors delivers world-class training with real-world expertise and modern methodologies.",
      icon: "graduation-cap",
    },
    {
      title: "Global Standards",
      description:
        "Training programs aligned with international aviation standards and regulatory requirements for safety and compliance.",
      icon: "shield-check",
    },
    {
      title: "Career Advancement",
      description:
        "Empowering aviation professionals with the skills and certifications needed to excel in their aviation careers.",
      icon: "trending-up",
    },
  ],
  about: {
    icon: "graduation-cap",
    blocks: [
      {
        heading: "Approved Training Organisations",
        paragraphs: [
          "Approved Training Organisations (ATOs) play a crucial role in the aviation sector, providing certified training programs for pilots, and other aviation professionals.",
          "Under the Directorate General of Civil Aviation (DGCA), ATOs in India are regulated to ensure that they meet the highest standards of aviation training.",
          "These organisations must adhere to strict guidelines regarding curriculum, facilities, instructors, and safety measures. ATOs are granted approval by the DGCA after a thorough evaluation process, ensuring that their training programs are aligned with national and international aviation standards.",
          "The DGCA regularly audits ATOs to maintain the quality and integrity of aviation training, which is essential for the safety and efficiency of civil aviation in India.",
        ],
      },
      {
        heading: "How Polaris India Supports ATOs",
        paragraphs: [
          "By leveraging Polaris India’s expertise in DGCA regulations and strategic consulting, ATOs can ensure they not only meet all necessary compliance requirements but also position themselves for long-term success and growth in the Indian aviation market.",
          "Polaris India can play a significant role in supporting Approved Training Organizations (ATOs) in India with regulatory compliance and strategic consulting by offering a range of specialized services.",
        ],
      },
    ],
    footnote: {
      before: "For more information, visit ",
      linkLabel: "www.dgca.gov.in",
      linkHref: "https://www.dgca.gov.in",
      after: ".",
    },
  },
  programmes: [
    {
      title: "Aircraft Training Organization (ATO)",
      description:
        "Professional pilot training programs designed to build skills, confidence, and career opportunities.",
      image: "/images/ato-gto/ato_cockpit_training.jpg",
      imageAlt: "Flight deck at dusk on approach",
      items: [
        "Pilot Training Programs",
        "Type Rating Courses",
        "Instrument Rating",
        "Multi-Engine Training",
        "Instructor Training",
        "Advanced Aviation Training",
      ],
    },
    {
      title: "Ground Training Organization (GTO)",
      description:
        "Comprehensive ground training programs covering essential aviation knowledge and regulations.",
      image: "/images/ato-gto/gto_ground_training_room.jpg",
      imageAlt: "Ground training classroom with simulator stations",
      items: [
        "Aviation Regulations",
        "Navigation & Meteorology",
        "Aircraft Systems",
        "Safety Management",
        "Aviation English",
        "Human Factors in Aviation",
      ],
    },
  ],
  whyChooseTitle: "Why Choose Polaris ATO/GTO",
  whyChoose: [
    {
      title: "Quality Training",
      description: "High-quality training with modern facilities and advanced technology.",
      icon: "award",
    },
    {
      title: "Industry Recognition",
      description: "Recognized certifications that are respected worldwide by aviation authorities.",
      icon: "globe",
    },
    {
      title: "Flexible Programs",
      description: "Customized training schedules to meet your specific goals and requirements.",
      icon: "map-pin-check",
    },
    {
      title: "Ongoing Support",
      description: "Continuous support throughout your training journey and beyond graduation.",
      icon: "headset",
    },
    {
      title: "Career Placement",
      description: "Assistance with career placement and industry connections worldwide.",
      icon: "building",
    },
  ],
  gridTitle: "We'll Help Manage Your Business",
  gridIcon: "clipboard-check",
  gridColumns: 4,
  offerings: [
    { title: "Aircraft Rules", icon: "scale" },
    { title: "Civil Aviation Requirements", icon: "clipboard-check" },
    { title: "AIP / AIC / Circulars", icon: "document" },
    { title: "CAP 7100", icon: "book-check" },
    { title: "Personnel Approvals / Training", icon: "user-check" },
    { title: "FSTD Approvals", icon: "badge-check" },
    { title: "Continuing Compliance", icon: "shield-check" },
    { title: "SQMS", icon: "clipboard-list" },
    { title: "Miscellaneous", icon: "folder" },
  ],
  closing: {
    title: ["Ready to Start Your Aviation Career?"],
    body:
      "Join thousands of successful aviation professionals who started their journey with Polaris ATO/GTO programs.",
    ctaLabel: "Contact Us",
    icon: "phone-call",
  },
};
