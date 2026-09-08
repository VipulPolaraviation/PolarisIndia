import type { Feature, Stat } from "@/types";

/**
 * Hero, mission, team and stats are transcribed from
 * docs/reference/page_screenshots/home.png.
 *
 * The "Why Polaris?" pillars carry the FULL copy from the live site
 * (polarisindia.org, fetched 2026-08-26) rather than the one-line captions the
 * mockup had room for. `description` is the opening paragraph shown on the card;
 * `paragraphs` is the complete text, revealed by the card's "Read more".
 */
export const homeContent = {
  heroIntro:
    "The expertise of our aviation professionals enables us to deliver top-notch services to clients. Navigating the complex world of aviation regulations can be challenging. At  Polaris Aviation , we are committed to guiding you through the intricacies of DGCA regulatory compliance with expert consultancy services tailored to your needs.",
  mission:
    "At  Polaris Aviation , our mission is to provide comprehensive and reliable consultancy services that ensure your operations meet all DGCA regulatory requirements efficiently and effectively thereby expediting the availability of aircraft for operations. We are dedicated to helping you maintain the highest standards of safety and compliance, fostering growth and innovation in your aviation endeavours.",
  // prev: "Dedicated aviation professionals with extensive experience in DGCA regulatory compliance, along with 40+ operations and training management. Our experts are committed to delivering personalized solutions to meet the unique needs of each client. With a focus on precision and dedication, we ensure your operations remain safe, efficient, and fully compliant."
  // Fixed: the "along with 40+ operations and training management" clause had no
  // noun for the 40+ to count; "personalized" → UK "personalised".
  team:
    "Dedicated aviation professionals with extensive experience in DGCA regulatory compliance, flight operations and training management. Our experts are committed to delivering personalised solutions to meet the unique needs of each client. With a focus on precision and dedication, we ensure your operations remain safe, efficient, and fully compliant.",
  features: [
    {
      // prev: "EXPERT TEAM" — shouting stored in the data. The card already
      // uppercases these titles in CSS, so the render is unchanged.
      title: "Expert Team",
      description: "At  Polaris Aviation , our expert team is the cornerstone of our success. Comprising of seasoned aviation professionals who have extensive experience in a variety of aviation roles including working with the regulator, operational and training management in scheduled airlines and military aviation.",
      paragraphs: [
        "At  Polaris Aviation , our expert team is the cornerstone of our success. Comprising of seasoned aviation professionals who have extensive experience in a variety of aviation roles including working with the regulator, operational and training management in scheduled airlines and military aviation.",
        "We pride ourselves on staying at the forefront of industry developments, ensuring that our team is equipped with the latest knowledge and skills to address your compliance as well as operational needs.",
        "Whether it's guiding you through complex regulatory changes or providing strategic insights into your flight operations, our experts are committed to delivering exceptional services and results in a timely manner.",
      ],
      icon: "users",
    },
    {
      // prev: "EXTENSIVE EXPERIENCE" — same, now Title Case like its three siblings.
      title: "Extensive Experience",
      description: "With years of extensive experience in the aviation industry, our core management team at  Polaris Aviation has a proven track record of helping clients navigate the complexities of DGCA regulations.",
      paragraphs: [
        "With years of extensive experience in the aviation industry, our core management team at  Polaris Aviation has a proven track record of helping clients navigate the complexities of DGCA regulations.",
        "Our experience spans various aspects of aviation compliance, including licensing, certification, safety management, and operational approvals. Our consultants bring a deep understanding of the DGCA regulations, having extensive experience in formulating, interpreting and applying regulations. This broad expertise enables us to anticipate challenges and provide proactive solutions that keep your operations running smoothly and efficiently.",
        "We understand the nuances of the industry and leverage our experience and expertise to offer practical and effective advice tailored to your unique circumstances.",
      ],
      icon: "award",
    },
    {
      title: "In-Depth Knowledge",
      description: "Our in-depth knowledge of DGCA regulations and the aviation sector sets us apart as leaders in regulatory consultancy. We continuously invest in expanding our understanding of evolving compliance requirements, ensuring that our clients benefit from the most current and relevant information.",
      paragraphs: [
        "Our in-depth knowledge of DGCA regulations and the aviation sector sets us apart as leaders in regulatory consultancy. We continuously invest in expanding our understanding of evolving compliance requirements, ensuring that our clients benefit from the most current and relevant information.",
        "Our comprehensive knowledge allows us to address a wide range of regulatory issues concerning certification, flight operations, flight crew training, flight safety, licensing etc. with confidence and precision, providing you with the assurance that your compliance efforts are in capable hands.",
      ],
      icon: "document",
    },
    {
      title: "Turnkey End-to-End Solutions",
      description: " Polaris Aviation offers turnkey end-to-end solutions that simplify the complex process of regulatory compliance. From initial consultation to the implementation of tailored strategies, we manage every aspect of regulatory compliance to ensure seamless integration with your operations.",
      paragraphs: [
        " Polaris Aviation offers turnkey end-to-end solutions that simplify the complex process of regulatory compliance. From initial consultation to the implementation of tailored strategies, we manage every aspect of regulatory compliance to ensure seamless integration with your operations.",
        "Our holistic approach covers everything from documentation and training to audits and continuous monitoring, providing you with a single point of contact for all your compliance needs.",
        "By choosing  Polaris Aviation , you gain a partner dedicated to delivering comprehensive solutions that drive efficiency and success.",
      ],
      icon: "puzzle",
    },
  ] satisfies Feature[],
  stats: [
    { value: "5+", label: "seasoned aviation professionals", icon: "users" },
    { value: "80+", label: "years of aviation experience", icon: "clock" },
    { value: "40,000+", label: "hours of flight experience", icon: "plane" },
  ] satisfies Stat[],
} as const;
