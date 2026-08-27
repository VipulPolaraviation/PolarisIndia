import type { Metadata } from "next";
import { FeatureCard } from "@/components/common/FeatureCard";
import { Stagger } from "@/components/motion";
import { AboutTeam, OfficeAndContact, SubsidiaryBand } from "@/components/sections/about";
import { PageHero } from "@/components/sections/shared";
import { Container } from "@/components/ui";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: "About Us",
  description: aboutContent.intro[0],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={aboutContent.heading}
        paragraphs={[...aboutContent.intro]}
        image={aboutContent.hero.image}
        imageAlt={aboutContent.hero.imageAlt}
        titleId="about-title"
      />

      <Container as="section" aria-label="What sets Polaris apart" className="py-10">
        <Stagger className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {aboutContent.features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} uppercaseTitle rule dots interactive />
          ))}
        </Stagger>
      </Container>

      <AboutTeam />
      <SubsidiaryBand />
      <OfficeAndContact />
    </>
  );
}
