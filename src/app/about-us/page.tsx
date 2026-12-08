import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FeatureCard } from "@/components/common/FeatureCard";
import { ScrollToHash } from "@/components/layout";
// prev: import { AboutJump, AboutTeam } from "@/components/sections/about";
// AboutJump was the "Why Polaris / Our team" anchor tabs.
import { AboutTeam } from "@/components/sections/about";
import { PageHero } from "@/components/sections/shared";
import { Reveal, Stagger } from "@/components/motion";
import { Container, SectionHeading } from "@/components/ui";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = pageMetadata({
  path: "/about-us",
  title: "About Us — DGCA Consultancy in New Delhi",
  description:
    "Polaris Aviation is a DGCA regulatory consultancy in New Delhi, led by aviation professionals with decades of combined operational experience.",
});

/** Company profile, differentiators and team. */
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

      {/* prev: <AboutJump /> — the "Why Polaris" / "Our team" jump tabs. The
          #why and #team ids below stay, so any existing deep link still works. */}

      <Container as="section" id="why" aria-labelledby="why-title" className="scroll-mt-28 py-10">
        <Reveal>
          <SectionHeading
            titleId="why-title"
            title="What sets us apart"
          />
        </Reveal>

        <Stagger className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {aboutContent.features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} uppercaseTitle rule dots interactive />
          ))}
        </Stagger>
      </Container>

      <AboutTeam />
    </>
  );
}
