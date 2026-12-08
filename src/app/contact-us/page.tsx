import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ScrollToHash } from "@/components/layout";
import { OfficeLocation } from "@/components/sections/about";
import { GetInTouch, SupportGrid } from "@/components/sections/contact";
import { PageHero } from "@/components/sections/shared";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = pageMetadata({
  path: "/contact-us",
  title: "Contact Us — DGCA Compliance Support",
  description:
    "Contact Polaris Aviation for DGCA regulatory compliance support. Based in Nizamuddin East, New Delhi — call +91 9818700817 or send us your requirement.",
});

export default function ContactPage() {
  return (
    <>
      <ScrollToHash />

      <PageHero
        title={contactContent.heading}
        paragraphs={[contactContent.intro]}
        image={contactContent.hero.image}
        imageAlt={contactContent.hero.imageAlt}
        titleId="contact-page-title"
      />

      <SupportGrid />
      <GetInTouch />
      <OfficeLocation />
    </>
  );
}
