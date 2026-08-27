import { Container, SectionHeading } from "@/components/ui";
import { FeatureCard } from "@/components/common/FeatureCard";
import { Reveal, Stagger } from "@/components/motion";
import { achievementsContent } from "@/content/achievements";

/** Four-step delivery model, numbered, matching the other card grids. */
export function ApproachSteps() {
  const { approach } = achievementsContent;

  return (
    <Container as="section" className="py-12">
      <Reveal>
        <SectionHeading title={approach.title} subtitle={approach.subtitle} />
      </Reveal>

      <Stagger className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {approach.steps.map((step, index) => (
          <FeatureCard
            key={step.title}
            feature={step}
            rule
            interactive
            className="relative"
            badge={`0${index + 1}`}
          />
        ))}
      </Stagger>
    </Container>
  );
}
