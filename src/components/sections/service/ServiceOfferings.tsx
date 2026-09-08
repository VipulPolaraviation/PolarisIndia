import { Card, Container, SectionHeading } from "@/components/ui";
import { Reveal, Stagger } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type { IconName, ServiceOffering } from "@/types";

/** Grid of regulatory service tiles: icon, title, short rule. */
export function ServiceOfferings({
  offerings,
  title,
  icon,
  columns = 4,
}: {
  offerings: ServiceOffering[];
  title?: string;
  icon?: IconName;
  columns?: 4 | 6;
}) {
  if (offerings.length === 0) return null;

  return (
    <Container as="section" aria-label={title ?? "What we do"} className="py-12">
      {title ? (
        <Reveal>
          <SectionHeading title={title} icon={icon} flanked uppercase />
        </Reveal>
      ) : null}

      <Stagger
        step={55}
        className={cn(
          "mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
          columns === 6 && "xl:grid-cols-6",
        )}
      >
        {offerings.map((offering) => (
          <Card
            key={offering.title}
            interactive
            className="flex flex-col items-center gap-3 px-4 py-6 text-center"
          >
            <Icon name={offering.icon} size={28} className="text-(--accent)" />
            {/* prev: className="text-[13px] leading-snug font-semibold" — kept at the
                label size, not the h3 size: this grid runs up to six columns. */}
            <h3 className="text-sm leading-snug font-semibold">{offering.title}</h3>
            <span className="short-rule mt-1 w-7" />
          </Card>
        ))}
      </Stagger>
    </Container>
  );
}
