import { Button, DotGrid, HeroCarousel } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { heroImageSets } from "@/config/hero-images";
import { freighterContent } from "@/content/services";

export function FreighterHero() {
  const { eyebrow, heading, intro, ctaLabel, ctaHref } = freighterContent;

  return (
    <section aria-labelledby="freighter-title" className="px-5 pt-8 sm:px-8">
      <div className="relative mx-auto grid max-w-295 overflow-hidden rounded-card bg-linear-to-br from-(--hero-from) to-(--hero-to) lg:grid-cols-[1fr_1fr] 2xl:max-w-7xl">
        <Reveal effect="up" duration={800} amount={0} className="relative px-5 py-10 sm:px-7 sm:py-12 lg:px-10 lg:py-16 2xl:px-12 2xl:py-20">
          <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-(--accent) uppercase">
            {eyebrow}
          </p>
          <h1 id="freighter-title" className="text-[clamp(2rem,6vw,2.75rem)] leading-[1.12] font-bold">
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          {/* prev: className="mt-5 max-w-sm text-sm leading-relaxed text-(--text)" */}
          <p className="mt-5 max-w-sm text-base leading-relaxed text-(--text)">{intro}</p>
          <div className="mt-8">
            <Button href={ctaHref}>{ctaLabel}</Button>
          </div>
          <DotGrid corner="bottom-right" size="size-20" />
        </Reveal>

        <Reveal effect="right" duration={1100} amount={0} className="relative h-64 lg:h-auto lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]">
          <HeroCarousel
            images={heroImageSets["freighter-operations"]}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
