import type { Feature, Stat } from "@/types";

/** Copy transcribed from docs/reference/page_screenshots/about.png. */
export const aboutContent = {
  heading: "About Us",
  hero: {
    // prev: about_hero_tower.webp — an airliner past the LAX control tower.
    image: "/images/about/about_hero_airliner.webp",
    imageAlt: "IndiGo Airbus A321 on an airport runway",
  },
  intro: [
    "At  Polaris Aviation , our mission is to provide comprehensive and reliable consultancy services that ensure your operations meet all DGCA regulatory requirements efficiently and effectively thereby expediting the availability of aircraft for operations.",
    "We are dedicated to helping you maintain the highest standards of safety and compliance fostering growth and innovation in your aviation endeavours.",
  ],
  features: [
    {
      title: "Expert Team",
      description:
        "Seasoned aviation professionals dedicated to delivering top-notch services with precision and integrity.",
      icon: "users",
    },
    {
      title: "Extensive Experience",
      description:
        "Decades of collective experience in aviation regulations, operations, and compliance.",
      icon: "award",
    },
    {
      title: "In-Depth Knowledge",
      description:
        "Deep understanding of DGCA regulations ensuring accurate, reliable, and compliant solutions.",
      icon: "document",
    },
    {
      title: "Turnkey End-to-End Solutions",
      description:
        "Comprehensive, holistic consultancy services covering every aspect of aviation compliance and operations.",
      icon: "puzzle",
    },
  ] satisfies Feature[],
  team: {
    title: "The Polaris Team",
    body:
      "Dedicated aviation professionals with extensive experience in DGCA regulatory compliance along with flight operations and training management. Our experts are committed to delivering personalised, effective solutions that meet the unique needs of each client. With a focus on innovation and excellence, we ensure your operations remain safe, efficient, and fully compliant.",
    image: "/images/about/about_team_photo.jpg",
    imageAlt: "The Polaris team reviewing documents around a table",
  },
  stats: [
    { value: "5+", label: "seasoned Aviation professionals", icon: "users" },
    { value: "80+", label: "years of aviation experience", icon: "clock" },
    { value: "40,000+", label: "hours of flight experience", icon: "plane" },
  ] satisfies Stat[],
  subsidiary: {
    icon: "building",
    lines: [
      " Polaris Aviation is a subsidiary of  Polaris Aviation  Pvt Ltd.",
      "While  Polaris Aviation  deals with all things aviation,",
      " Polaris Aviation is the hospitality, retail and travel arm.",
    ],
  },
  office: {
    title: "Our Office",
    image: "/images/about/about_office_tower.jpg",
    imageAlt: "Airport control tower and terminal building",
  },
  getInTouch: {
    title: "Get In Touch",
    body:
      "We're here to assist you with your aviation consultancy needs. Reach out to our team for expert guidance and tailored solutions.",
  },
  footerNote:
    "Any third-party content, logos, or trademarks displayed on this site are the property of their respective owners.",
} as const;
