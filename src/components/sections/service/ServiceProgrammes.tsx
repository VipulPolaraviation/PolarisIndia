import Image from "next/image";
import { Card, Container, Icon } from "@/components/ui";
import { Stagger } from "@/components/motion";
import type { ServiceProgramme } from "@/types";

/** Two side-by-side programme cards with photo, blurb and a ticked list. */
export function ServiceProgrammes({ programmes }: { programmes: ServiceProgramme[] }) {
  return (
    <Container as="section" aria-label="Training programmes" className="py-8">
      <Stagger className="grid gap-5 lg:grid-cols-2" step={140}>
        {programmes.map((programme) => (
          <Card key={programme.title} interactive className="group/prog overflow-hidden p-4">
            <div className="relative h-44 overflow-hidden rounded-xl sm:h-52">
              <Image
                src={programme.image}
                alt={programme.imageAlt}
                fill
                sizes="(min-width: 100em) 43vw, (min-width: 1024px) 540px, 100vw"
                className="object-cover transition-transform duration-500 group-hover/prog:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/prog:scale-100"
              />
            </div>

            <div className="px-2 pt-5 pb-2">
              <h2 className="text-base font-semibold text-(--accent)">{programme.title}</h2>
              {/* prev: className="mt-3 text-[13px] leading-relaxed text-(--text)" */}
              <p className="mt-3 text-base leading-relaxed text-(--text)">
                {programme.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {programme.items.map((item) => (
                  /* prev: className="flex items-center gap-2.5 text-[13px] font-medium" */
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                    <Icon name="check" size={16} className="text-(--accent)" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </Stagger>
    </Container>
  );
}
