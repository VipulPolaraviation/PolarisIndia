import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Button, Container, DraggableCard } from "@/components/ui";
import { freighterContent } from "@/content/services/freighter-operations";

/**
 * Hero for Freighter Operations, reproducing the supplied design.
 *
 * Desktop: the photograph is absolutely positioned across the right 58% and
 * cut with a diagonal `clip-path: polygon(12% 0, 100% 0, 100% 100%, 0 100%)`,
 * so the copy on the left sits on the flat hero background while the highlights
 * card floats over the image edge.
 *
 * Mobile (<768px): the design drops the clip entirely, makes the picture a
 * normal 240px-tall block and orders it AFTER the copy — hence `order-2` and
 * the switch from absolute to static positioning rather than simply hiding it.
 */
export function FreighterHero() {
  const { hero, highlights } = freighterContent;

  return (
    <section
      aria-labelledby="freighter-title"
      className="relative flex flex-col overflow-hidden border-b-[3px] border-(--accent) bg-(--hero-from) md:block"
    >
      {/* order-2 puts the photo below the copy on mobile; on md+ it becomes the
          absolutely-positioned right-hand panel. */}
      <div className="relative order-2 h-60 w-full md:absolute md:inset-y-0 md:right-0 md:order-none md:h-auto md:w-[58%] md:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="(min-width: 768px) 58vw, 100vw"
          /* prev: object-bottom — it kept the bottom of the frame, which on a
             wide viewport (the band reaches 2.59:1) sliced the top off the
             aircraft. The replacement photo is vertically centred. */
          className="object-cover object-center"
        />
        {/* Softens the image where it meets the copy. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(240_245_255_/_0.24),transparent_40%)]"
        />
      </div>

      <Container className="relative flex flex-col gap-7 py-10 md:grid md:grid-cols-[1fr_0.85fr] md:items-center md:gap-8 md:py-16">
        <div className="md:max-w-[460px]">
          <h1
            id="freighter-title"
            className="text-[clamp(2.3rem,4.2vw,3rem)] leading-[1.12] font-bold"
          >
            {hero.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <span className="mt-6 block h-[3px] w-9 rounded-sm bg-(--accent)" />

          <p className="mt-6 text-[1.055rem] leading-[1.65] text-(--text)">{hero.intro}</p>

          <Button
            href={hero.ctaHref}
            className="mt-4"
            iconRight={<Icon name="send" size={16} />}
          >
            {hero.ctaLabel}
          </Button>
        </div>
      </Container>

      {/* The floating card. --glass + blur so the photo shows through faintly
          where it overlaps on desktop.

          From lg up it is anchored to the SECTION, not to the Container. The
          photo is absolute across the right 58% of the full viewport, but the
          Container caps at 1800px — so a container-aligned card drifted into
          the middle of the picture on a wide screen. Below lg it stays in
          normal flow under the copy, carrying the Container's own gutter. */}
      <DraggableCard
        as="ul"
        label="Drag to move the highlights panel"
        /* prev: lg:top-1/2 with lg:-translate-y-1/2. Dropped both: the panel
           now sits top-right, and a Tailwind translate on this element would
           be overwritten by the inline transform the drag applies. */
        className="relative z-10 mx-5 mb-10 rounded-2xl border border-(--border) bg-(--glass) p-5 shadow-float backdrop-blur-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) sm:mx-8 lg:absolute lg:top-10 lg:right-8 lg:mx-0 lg:mb-0 lg:w-[min(100%,340px)] lg:p-6 xl:top-12 xl:right-12 2xl:right-16"
      >
        {highlights.map((item, i) => (
          <li
            key={item.title}
            className={
              i === 0
                ? "flex items-start gap-4"
                : "mt-5 flex items-start gap-4 border-t border-(--border) pt-5 md:mt-[22px] md:pt-[22px]"
            }
          >
            <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-(--accent) text-white">
              <Icon name={item.icon} size={18} />
            </span>
            <div>
              <h2 className="text-sm leading-normal font-semibold tracking-[0.06em] text-(--accent) uppercase">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-(--text)">{item.description}</p>
            </div>
          </li>
        ))}
      </DraggableCard>

    </section>
  );
}
