import { Button, Card, Divider, DraggableCard, HeroCarousel, Icon, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { heroImageSets } from "@/config/hero-images";
import { ROUTES } from "@/lib/constants";
// prev: import { BackToHome } from "@/components/layout/BackToHome";  — removed with the button.
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/types";

/**
 * Photo on the right with a diagonal edge, copy on the left over a pale wash.
 * Scheduled Operators floats its highlight card over the photo; the other
 * pages show the highlights as a separate row underneath.
 */
export function ServiceHero({ service }: { service: ServiceDetail }) {
  const accentFrom = service.accentFrom ?? (service.accentLast ? service.heading.length - 1 : -1);
  const heroImages =
    service.slug === "scheduled-operators" || service.slug === "nsop" || service.slug === "ato-gto"
      ? heroImageSets[service.slug]
      : [{ src: service.image, alt: service.imageAlt ?? service.title }];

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
        <HeroCarousel
          images={heroImages}
          sizes="(min-width: 1024px) 60vw, 100vw"
          imageClassName="object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-(--hero-from) from-0% via-(--hero-from)/35 via-20% to-transparent to-42%" />
      </Reveal>

      <div className="relative mx-auto grid max-w-295 gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:py-16 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px] 2xl:px-10 2xl:py-20">
        <Reveal effect="up" duration={800} amount={0} className="max-w-[460px]">
          {/* prev: <BackToHome /> — the "Back to Home" button, removed on request. */}

          {/* PREVIOUS — the hero eyebrow: service icon + the page name in small
              accent caps ("SCHEDULED OPERATORS", "NSOP", "ATO/GTO"), sitting
              directly above the h1 that already says the same thing. Removed on
              request from every service hero. `eyebrow` and `icon` stay on the
              content objects — they are read elsewhere — so restoring is a paste:

          {service.eyebrow ? (
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-(--accent) uppercase">
              {service.icon ? <IconBadge name={service.icon} size="sm" className="size-8" /> : null}
              {service.eyebrow}
            </p>
          ) : null}
          */}

          <h1 id="service-title" className="text-[clamp(2rem,6vw,3rem)] leading-[1.12] font-bold">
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

          {/* prev: className="mt-6 text-sm leading-relaxed text-(--text)" */}
          <p className="mt-6 text-base leading-relaxed text-(--text)">{service.intro}</p>

          <div className="mt-8">
            <Button href={ROUTES.contact} iconRight={<Icon name="send" size={15} />}>
              {/* prev: contact us — every other CTA on the site is title case. */}
              Contact Us
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Glass panel over the photo: translucent so the aircraft still reads
          through it, blurred so the copy stays legible either way.

          From lg up it is taken out of the grid and anchored to the SECTION,
          not to the content container. The photo is full-bleed to the
          viewport edge but the container caps at 1800px, so a grid-aligned
          card drifted into the middle of the picture on a wide screen — it
          sat over the aircraft instead of beside it. Anchoring to the
          section keeps it against the right edge at any width. Below lg it
          stays in normal flow under the copy, carrying the container's own
          gutter. */}
      {service.highlightsOverHero ? (
        /* DraggableCard is the positioned element; the Reveal lives inside it.
           Keeping them on separate elements matters: Reveal animates with a
           CSS transform and the drag applies an inline one, so sharing an
           element would make each overwrite the other. */
        <DraggableCard
          label="Drag to move the highlights panel"
          className="relative z-10 mx-5 mb-10 max-w-[340px] self-center rounded-2xl sm:mx-8 lg:absolute lg:top-10 lg:right-8 lg:mx-0 lg:mb-0 lg:w-full lg:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) xl:top-12 xl:right-12 2xl:right-16"
        >
          <Card
            as={Reveal}
            className="bg-(--card)/85 p-6 shadow-float ring-1 ring-black/5 backdrop-blur-md dark:ring-white/10"
          >
            <ul className="space-y-5">
              {service.highlights.map((highlight, index) => (
                <li key={highlight.title}>
                  {index > 0 ? <Divider className="mb-5 opacity-70" /> : null}
                  <div className="flex gap-4">
                    <IconBadge name={highlight.icon} tone="solid" size="sm" />
                    <div className="min-w-0">
                      {/* prev: className="text-[12px] font-bold tracking-[0.08em] ..." —
                          now matches the other uppercase eyebrows (text-xs). */}
                      <h2 className="text-xs font-bold tracking-[0.08em] text-(--accent) uppercase">
                        {highlight.title}
                      </h2>
                      {/* prev: text-[13px] — kept at label size: this panel overlays the hero. */}
                      <p className="mt-1.5 text-sm leading-relaxed text-(--text)">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </DraggableCard>
      ) : null}

      {/* Thin accent rule closing the hero, as on the NSOP and ATO/GTO mockups. */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 hidden h-[3px] bg-(--accent) md:block" />

      <div className="relative h-48 md:hidden">
        <HeroCarousel images={heroImages} sizes="100vw" />
      </div>
    </section>
  );
}
