import { FeatureCard } from "@/components/common/FeatureCard";
import { Reveal, Stagger } from "@/components/motion";
import { Container, SectionHeading } from "@/components/ui";
import { contactContent } from "@/content/contact";

export function SupportGrid() {
  const { supportTitle, supportSubtitle, support } = contactContent;

  return (
    <Container as="section" id="support" aria-labelledby="support-title" className="scroll-mt-28 py-10">
      <Reveal>
        <SectionHeading titleId="support-title" title={supportTitle} subtitle={supportSubtitle} uppercase />
      </Reveal>
      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {support.map((item) => (
          <FeatureCard key={item.title} feature={item} align="center" rule interactive />
        ))}
      </Stagger>
    </Container>
  );
}
