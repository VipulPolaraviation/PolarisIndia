import { Button, Card, Container, Icon, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import type { Achievement } from "@/types";

/** Wide highlight block for entries marked `featured` in the content file. */
export function FeaturedAchievement({ item }: { item: Achievement }) {
  return (
    <Container as="section" className="py-8">
      <Card
        as={Reveal}
        tone="band"
        flat
        className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:p-10"
      >
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-(--accent) uppercase">
            <span className="h-px w-6 bg-(--accent)" />
            Featured
          </p>
          <h2 className="mt-4 text-2xl leading-tight font-bold sm:text-3xl">{item.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-(--text)">{item.summary}</p>

          {item.href ? (
            <div className="mt-7">
              <Button href={item.href} iconRight={<Icon name="arrow-right" size={16} />}>
                View details
              </Button>
            </div>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:content-center">
          {(item.metrics ?? []).map((metric) => (
            <Card key={metric.label} className="p-5">
              <p className="text-2xl font-bold text-(--heading)">{metric.value}</p>
              <p className="mt-1 text-[12px] text-(--text)">{metric.label}</p>
            </Card>
          ))}

          {item.tags.length > 0 ? (
            <Card className="p-5 sm:col-span-2">
              <div className="flex items-center gap-3">
                <IconBadge name={item.icon ?? "badge-check"} size="sm" />
                <ul className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-(--tint) px-2 py-1 text-[11px] font-medium text-(--accent)"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ) : null}
        </div>
      </Card>
    </Container>
  );
}
