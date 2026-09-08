import { Button, HeroCarousel, Icon } from "@/components/ui";
import { Reveal } from "@/components/motion";
// prev: import { BackToHome } from "@/components/layout/BackToHome";  — removed with the button.
import { heroImageSets } from "@/config/hero-images";
import { cplAtplContent } from "@/content/services";

/** Big two-line wordmark on the left, cockpit photo cut diagonally on the right. */
export function CplHero() {
  const { heading, subheading, intro, ctaLabel, ctaHref } = cplAtplContent;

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
        <HeroCarousel
          images={heroImageSets["cpl-atpl"]}
          sizes="60vw"
        />
      </Reveal>

      <div className="relative mx-auto max-w-295 px-5 py-12 sm:px-8 sm:py-16 lg:py-24 2xl:max-w-7xl 2xl:px-10 2xl:py-28">
        <Reveal effect="up" duration={800} amount={0} className="max-w-[420px]">
          {/* prev: <BackToHome /> — the "Back to Home" button, removed on request. */}

          <h1 id="cpl-title" className="text-[clamp(2.75rem,9vw,4.5rem)] leading-[1.02] font-extrabold">
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-6 text-2xl font-bold text-(--accent) sm:text-[28px]">{subheading}</p>

          {/* prev: className="mt-4 text-sm text-(--text)" */}
          <p className="mt-4 text-base text-(--text)">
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
        <HeroCarousel images={heroImageSets["cpl-atpl"]} sizes="100vw" />
      </div>
    </section>
  );
}
