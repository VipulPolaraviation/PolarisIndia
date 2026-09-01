import type { Metadata } from "next";
import { FeatureCard } from "@/components/common/FeatureCard";
import { ScrollToHash } from "@/components/layout";
import { AboutJump, AboutTeam, OfficeLocation, SubsidiaryBand } from "@/components/sections/about";
import { GetInTouch, SupportGrid } from "@/components/sections/contact";
import { PageHero } from "@/components/sections/shared";
import { Reveal, Stagger } from "@/components/motion";
import { Container, SectionHeading } from "@/components/ui";
import { aboutContent } from "@/content/about";
import { contactContent } from "@/content/contact";

export const metadata: Metadata = {
  title: "About Us",
  description: `${aboutContent.intro[0]} ${contactContent.intro}`,
  alternates: { canonical: "/about-us" },
};

/**
 * About Us and Contact Us are one page: who Polaris India is, then how to reach
 * them. /contact-us redirects here to #contact (see next.config.ts), and the
 * anchor row under the hero keeps the longer page navigable.
 */
export default function AboutPage() {
  return (
    <>
      <ScrollToHash />

      <PageHero
        title={aboutContent.heading}
        paragraphs={[...aboutContent.intro]}
        image={aboutContent.hero.image}
        imageAlt={aboutContent.hero.imageAlt}
        titleId="about-title"
      />

      <AboutJump />

      <Container as="section" id="why" aria-labelledby="why-title" className="scroll-mt-28 py-10">
        <Reveal>
          <SectionHeading
            titleId="why-title"
            title="What sets us apart"
            subtitle="The four things clients tell us make the difference on a DGCA submission."
          />
        </Reveal>

        <Stagger className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {aboutContent.features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} uppercaseTitle rule dots interactive />
          ))}
        </Stagger>
      </Container>

      <AboutTeam />
      <SubsidiaryBand />

      <SupportGrid />
      <GetInTouch />
      <OfficeLocation />
    </>
  );
}
