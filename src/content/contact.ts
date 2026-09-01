import type { Feature } from "@/types";

/**
 * Copy transcribed from docs/reference/page_screenshots/contact.png.
 *
 * Contact Us is no longer its own route — these sections render inside About Us.
 * `heading` and `hero` are kept because the mockup had them, but nothing renders
 * them now: the merged page leads with the About hero instead.
 */
export const contactContent = {
  heading: "Contact Us",
  intro:
    "We're here to help you navigate DGCA regulatory compliance with expert guidance and dedicated support.",
  hero: {
    image: "/images/contact/contact_hero_aircraft.jpg",
    imageAlt: "Airliner on the runway at golden hour",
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
    imageAlt: "Map showing the Polaris India office in Nizamuddin East, New Delhi",
    title: "Our Location",
  },
  supportTitle: "We're here to support you",
  supportSubtitle:
    "From inquiries to partnerships, our team ensures you receive the right solutions, every time.",
  support: [
    {
      title: "Expert Consultation",
      description: "Connect with our experts for guidance on DGCA regulations and compliance.",
      icon: "users",
    },
    {
      title: "Tailored Solutions",
      description: "We provide customized solutions to meet your unique aviation needs.",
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
