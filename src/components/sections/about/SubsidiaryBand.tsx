import { Card, Container, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { aboutContent } from "@/content/about";

/** Pale band explaining the Polaris India / Polaris Aviation relationship. */
export function SubsidiaryBand() {
  const { subsidiary } = aboutContent;

  return (
    <Container as="section" className="py-6">
      <Card as={Reveal} tone="band" flat className="relative flex items-center gap-7 overflow-hidden p-8">
        <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-40 opacity-60" />
        <IconBadge name={subsidiary.icon} size="lg" className="size-24 shrink-0 bg-(--card)" />
        <div className="relative space-y-1 text-sm leading-relaxed text-(--heading) sm:text-base">
          {subsidiary.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Card>
    </Container>
  );
}
