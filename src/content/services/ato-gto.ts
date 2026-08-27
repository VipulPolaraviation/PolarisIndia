import type { ServiceDetail } from "@/types";

/** Copy transcribed from docs/reference/page_screenshots/ato_gto.png. */
export const atoGto: ServiceDetail = {
  slug: "ato-gto",
  title: "ATO / GTO",
  href: "/ato-gto",
  icon: "cube",
  image: "/images/ato-gto/ato_gto_hero_business_jet.png",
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
  programmes: [
    {
      title: "Aircraft Training Organization (ATO)",
      description:
        "Professional pilot training programs designed to build skills, confidence, and career opportunities.",
      image: "/images/ato-gto/ato_cockpit_training.png",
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
      image: "/images/ato-gto/gto_ground_training_room.png",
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
  offerings: [],
  closing: {
    title: ["Ready to Start Your Aviation Career?"],
    body:
      "Join thousands of successful aviation professionals who started their journey with Polaris ATO/GTO programs.",
    ctaLabel: "Contact Us",
    icon: "phone-call",
  },
  contactStrip: true,
};
