import { FeatureCard } from "@/components/common/FeatureCard";
import { Reveal, Stagger } from "@/components/motion";
import { Container, SectionHeading } from "@/components/ui";
import { homeContent } from "@/content/home";

/**
 * Four pillars carrying the live site's full copy. Two columns rather than
 * four: at four across, paragraphs this long become unreadable ribbons.
 */
export function WhyPolaris() {
  return (
    <Container as="section" className="py-14 lg:py-16">
      <Reveal>
        <SectionHeading title="Why Polaris?" flanked uppercase />
      </Reveal>

      <Stagger className="mt-9 grid gap-5 lg:grid-cols-2" step={110}>
        {homeContent.features.map((feature) => (
          <FeatureCard
            key={feature.title}
            feature={feature}
            uppercaseTitle
            rule
            interactive
            expandable
          />
        ))}
      </Stagger>
    </Container>
  );
}
