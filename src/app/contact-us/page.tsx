import type { Metadata } from "next";
import { ScrollToHash } from "@/components/layout";
import { OfficeLocation } from "@/components/sections/about";
import { GetInTouch, SupportGrid } from "@/components/sections/contact";
import { PageHero } from "@/components/sections/shared";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description: contactContent.intro,
  alternates: { canonical: "/contact-us" },
};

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
