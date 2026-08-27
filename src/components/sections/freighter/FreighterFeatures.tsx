import { FeatureCard } from "@/components/common/FeatureCard";
import { Reveal, Stagger } from "@/components/motion";
import { Container, SectionHeading } from "@/components/ui";
import { freighterContent } from "@/content/services";

export function FreighterFeatures() {
  const { features } = freighterContent;

  return (
    <Container as="section" className="py-10">
      <Reveal>
        <SectionHeading title={features.title} subtitle={features.sectionSubtitle} />
      </Reveal>
      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.items.map((item) => (
          <FeatureCard
            key={item.title}
            feature={item}
            layout="row"
            interactive
          />
        ))}
      </Stagger>
    </Container>
  );
}
