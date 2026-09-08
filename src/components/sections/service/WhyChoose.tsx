import { Card, Container, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import type { ServiceHighlight } from "@/types";

/** Five-up row inside one card, split by vertical rules (ATO/GTO page). */
export function WhyChoose({
  title,
  items,
}: {
  title: string;
  items: ServiceHighlight[];
}) {
  return (
    <Container as="section" aria-labelledby="why-choose" className="py-8">
      <Card as={Reveal} className="p-5 sm:p-7 lg:p-9">
        <h2 id="why-choose" className="text-center text-xl font-bold sm:text-2xl">
          {title}
        </h2>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-(--border)">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center lg:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <IconBadge name={item.icon} />
              {/* prev: <h3 className="mt-4 text-[13px] font-semibold"> — a card heading
                  must not sit below its own body copy in the scale. */}
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              {/* prev: className="mt-2 text-[13px] leading-relaxed text-(--text)" */}
              <p className="mt-2 text-base leading-relaxed text-(--text)">{item.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </Container>
  );
}
