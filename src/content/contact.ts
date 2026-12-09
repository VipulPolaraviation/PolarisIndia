import type { Feature } from "@/types";

/**
 * Copy transcribed from docs/reference/page_screenshots/contact.png.
 *
 * Contact page content transcribed from the supplied reference design.
 */
export const contactContent = {
  heading: "Contact Us",
  intro:
    "We're here to help you navigate DGCA regulatory compliance with expert guidance and dedicated support.",
  hero: {
    image: "/images/contact/contact_hero_aircraft.webp",
    imageAlt: "IndiGo Airbus A321 climbing above the clouds",
  },
  getInTouchTitle: "Get in touch",
  formTitle: "Leave us a message!",
  assurance: {
    title: "We're Here for You",
    body:
      "Our team is ready to assist you with any queries related to DGCA compliance, operations, or consultancy services.",
    icon: "headset",
  },
  map: {
    image: "/images/contact/contact_map.jpg",
    imageAlt: "Map showing the  Polaris Aviation office in Nizamuddin East, New Delhi",
    title: "Our Location",
  },
  supportTitle: "We're here to support you",
  // prev: "From inquiries to partnerships, ..." — UK English elsewhere on the site.
  supportSubtitle:
    "From enquiries to partnerships, our team ensures you receive the right solutions, every time.",
  support: [
    {
      title: "Expert Consultation",
      description: "Connect with our experts for guidance on DGCA regulations and compliance.",
      icon: "users",
    },
    {
      title: "Tailored Solutions",
      // prev: "We provide customized solutions to meet your unique aviation needs."
      description: "We provide customised solutions to meet your unique aviation needs.",
      icon: "target",
    },
    {
      title: "Timely Support",
      description: "Our team is committed to quick response and reliable support.",
      icon: "clock",
    },
    {
      title: "Long-term Partnership",
      description: "Building lasting relationships with clients based on trust and excellence.",
      icon: "handshake",
    },
  ] satisfies Feature[],
} as const;
