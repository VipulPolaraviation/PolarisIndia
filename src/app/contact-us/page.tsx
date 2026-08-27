import type { Metadata } from "next";
import { GetInTouch, LocationMap, SupportGrid } from "@/components/sections/contact";
import { PageHero } from "@/components/sections/shared";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description: contactContent.intro,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={contactContent.heading}
        paragraphs={[contactContent.intro]}
        image={contactContent.hero.image}
        imageAlt={contactContent.hero.imageAlt}
        titleId="contact-title"
        size="lg"
      />
      <GetInTouch />
      <LocationMap />
      <SupportGrid />
    </>
  );
}
