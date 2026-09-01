import Image from "next/image";
import { Button, Card, Divider, Icon, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/types";

/**
 * Photo on the right with a diagonal edge, copy on the left over a pale wash.
 * Scheduled Operators floats its highlight card over the photo; the other
 * pages show the highlights as a separate row underneath.
 */
export function ServiceHero({ service }: { service: ServiceDetail }) {
  const accentFrom = service.accentFrom ?? (service.accentLast ? service.heading.length - 1 : -1);

  return (
    <section
      aria-labelledby="service-title"
      className="relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to)"
    >
      <Reveal
        effect="right"
        duration={1100}
        amount={0}
        className="absolute inset-y-0 right-0 hidden w-[58%] md:block [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]"
      >
        <Image
          src={service.image}
          alt={service.imageAlt ?? service.title}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-(--hero-from) from-0% via-(--hero-from)/35 via-20% to-transparent to-42%" />
      </Reveal>

      <div className="relative mx-auto grid max-w-295 gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:py-16">
        <Reveal effect="up" duration={800} amount={0} className="max-w-[460px]">
          {service.eyebrow ? (
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-(--accent) uppercase">
              {service.icon ? <IconBadge name={service.icon} size="sm" className="size-8" /> : null}
              {service.eyebrow}
            </p>
          ) : null}

          <h1 id="service-title" className="text-3xl leading-tight font-bold sm:text-[42px]">
            {service.heading.map((line, index) => (
              <span
                key={line}
                className={cn("block", accentFrom >= 0 && index >= accentFrom && "text-(--accent)")}
              >
                {line}
              </span>
            ))}
          </h1>

          <span className="short-rule mt-5" />

          <p className="mt-6 text-sm leading-relaxed text-(--text)">{service.intro}</p>

          <div className="mt-8">
            <Button href={ROUTES.contact} iconRight={<Icon name="send" size={15} />}>
              contact us
            </Button>
          </div>
        </Reveal>

        {/* Glass panel over the photo: translucent so the aircraft still reads
            through it, blurred so the copy stays legible either way. */}
        {service.highlightsOverHero ? (
          <Card
            as={Reveal}
            className="relative z-10 w-full max-w-[340px] self-center bg-(--card)/85 p-6 shadow-float ring-1 ring-black/5 backdrop-blur-md lg:justify-self-end dark:ring-white/10"
          >
            <ul className="space-y-5">
              {service.highlights.map((highlight, index) => (
                <li key={highlight.title}>
                  {index > 0 ? <Divider className="mb-5 opacity-70" /> : null}
                  <div className="flex gap-4">
                    <IconBadge name={highlight.icon} tone="solid" size="sm" />
                    <div className="min-w-0">
                      <h2 className="text-[12px] font-bold tracking-[0.08em] text-(--accent) uppercase">
                        {highlight.title}
                      </h2>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-(--text)">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>

      {/* Thin accent rule closing the hero, as on the NSOP and ATO/GTO mockups. */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 hidden h-[3px] bg-(--accent) md:block" />

      <div className="relative h-48 md:hidden">
        <Image
          src={service.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
