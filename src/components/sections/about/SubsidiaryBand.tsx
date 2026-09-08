import { Card, Container, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { aboutContent } from "@/content/about";

/** Pale band explaining the  Polaris Aviation /  Polaris Aviation  relationship. */
export function SubsidiaryBand() {
  const { subsidiary } = aboutContent;

  return (
    <Container as="section" className="py-6">
      <Card as={Reveal} tone="band" flat className="relative flex flex-col items-start gap-5 overflow-hidden p-5 sm:flex-row sm:items-center sm:gap-7 sm:p-8">
        <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-40 opacity-60" />
        <IconBadge name={subsidiary.icon} size="lg" className="size-20 shrink-0 bg-(--card) sm:size-24" />
        <div className="relative space-y-1 text-sm leading-relaxed text-(--heading) sm:text-base">
          {subsidiary.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Card>
    </Container>
  );
}
