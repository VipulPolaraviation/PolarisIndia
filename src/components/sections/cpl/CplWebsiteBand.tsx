import { Card, Container, DotGrid, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { cplAtplContent } from "@/content/services";

export function CplWebsiteBand() {
  const { websiteBand } = cplAtplContent;

  return (
    <Container as="section" className="py-8">
      <Card as={Reveal} interactive className="relative flex flex-col items-center gap-6 overflow-hidden p-8 sm:flex-row">
        <DotGrid corner="top-left" size="size-24" />
        <IconBadge name="globe" size="lg" className="size-20 shrink-0" />
        <div>
          {/* prev: className="text-sm text-(--text)" */}
          <p className="text-base text-(--text)">{websiteBand.before}</p>
          <a
            href={websiteBand.linkHref}
            className="text-xl font-bold text-(--accent) hover:underline sm:text-2xl"
          >
            {websiteBand.linkLabel}
          </a>
          {/* prev: className="text-sm text-(--text)" */}
          <p className="text-base text-(--text)">{websiteBand.after}</p>
        </div>
      </Card>
    </Container>
  );
}
