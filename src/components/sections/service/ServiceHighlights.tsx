import { FeatureCard } from "@/components/common/FeatureCard";
import { Reveal, Stagger } from "@/components/motion";
import { Card, Container, IconBadge } from "@/components/ui";
import type { ServiceHighlight } from "@/types";

/**
 * "cards" is the NSOP row of separate cards; "panel" is the ATO/GTO single
 * card split by vertical rules.
 */
export function ServiceHighlights({
  highlights,
  variant = "cards",
}: {
  highlights: ServiceHighlight[];
  variant?: "cards" | "panel";
}) {
  if (variant === "panel") {
    return (
      <Container as="section" aria-label="Highlights" className="py-10">
        <Card as={Reveal} className="grid gap-7 p-5 sm:p-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-(--border)">
          {highlights.map((highlight) => (
            <div key={highlight.title} className="md:px-7 md:first:pl-0 md:last:pr-0">
              <IconBadge name={highlight.icon} tone="solid" />
              {/* prev: <h3 className="mt-4 text-sm font-semibold"> */}
              <h3 className="mt-4 text-base font-semibold">{highlight.title}</h3>
              {/* prev: className="mt-2 text-[13px] leading-relaxed text-(--text)" */}
              <p className="mt-2 text-base leading-relaxed text-(--text)">
                {highlight.description}
              </p>
            </div>
          ))}
        </Card>
      </Container>
    );
  }

  return (
    <Container as="section" aria-label="Highlights" className="py-10">
      <Stagger className="grid gap-5 md:grid-cols-3">
        {highlights.map((highlight) => (
          <FeatureCard key={highlight.title} feature={highlight} iconTone="solid" interactive />
        ))}
      </Stagger>
    </Container>
  );
}
