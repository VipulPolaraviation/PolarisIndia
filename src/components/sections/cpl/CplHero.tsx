import Image from "next/image";
import { Button, Icon } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { cplAtplContent } from "@/content/services";

/** Big two-line wordmark on the left, cockpit photo cut diagonally on the right. */
export function CplHero() {
  const { heading, subheading, intro, ctaLabel, ctaHref, hero } = cplAtplContent;

  return (
    <section
      aria-labelledby="cpl-title"
      className="relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to)"
    >
      <Reveal
        effect="right"
        duration={1100}
        amount={0}
        className="absolute inset-y-0 right-0 hidden w-[58%] md:block [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="60vw"
          className="object-cover"
        />
      </Reveal>

      <div className="relative mx-auto max-w-295 px-5 py-16 sm:px-8 lg:py-24">
        <Reveal effect="up" duration={800} amount={0} className="max-w-[420px]">
          <h1 id="cpl-title" className="text-5xl leading-[1.02] font-extrabold sm:text-6xl">
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-6 text-2xl font-bold text-(--accent) sm:text-[28px]">{subheading}</p>

          <p className="mt-4 text-sm text-(--text)">
            {intro.before}
            <a href={intro.linkHref} className="font-medium text-(--accent) hover:underline">
              {intro.linkLabel}
            </a>
            {intro.after}
          </p>

          <div className="mt-8">
            <Button href={ctaHref} size="lg" iconRight={<Icon name="arrow-up-right" size={18} />}>
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>

      <div className="relative h-56 md:hidden">
        <Image src={hero.image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}
