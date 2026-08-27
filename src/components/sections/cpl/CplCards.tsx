import { Card, Container, IconBadge } from "@/components/ui";
import { Stagger } from "@/components/motion";
import { cplAtplContent } from "@/content/services";

export function CplCards() {
  return (
    <Container as="section" aria-label="Why join Polaris" className="py-12">
      <Stagger className="grid gap-6 md:grid-cols-2" step={140}>
        {cplAtplContent.cards.map((card) => (
          <Card key={card.title.join(" ")} interactive className="flex gap-6 p-7">
            <IconBadge name={card.icon} size="lg" className="size-20 shrink-0" />
            <div>
              <h2 className="text-xl leading-snug font-bold text-(--accent)">
                {card.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-(--text)">{card.description}</p>
            </div>
          </Card>
        ))}
      </Stagger>
    </Container>
  );
}
