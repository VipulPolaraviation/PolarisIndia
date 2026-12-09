import { Reveal } from "@/components/motion";
import { Button, HeroCarousel, Icon } from "@/components/ui";
import { heroImageSets } from "@/config/hero-images";
import { homeContent } from "@/content/home";
import { ROUTES } from "@/lib/constants";

/**
 * Full-bleed hero: copy on a pale wash at the left, photo cut diagonally on the
 * right. Matches docs/reference/page_screenshots/home.png.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="photo-hero relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to)"
    >
      <Reveal
        effect="right"
        duration={1100}
        amount={0}
        className="photo-hero-media absolute inset-y-0 right-0 hidden w-[62%] md:block [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]"
      >
        <HeroCarousel
          images={heroImageSets.home}
          sizes="(min-width: 100em) 50vw, 65vw"
        />
      </Reveal>

      <div className="photo-hero-copy relative mx-auto max-w-295 px-5 py-12 sm:px-8 sm:py-14 lg:py-20 2xl:max-w-(--wide-content) 2xl:px-10 2xl:py-24">
        <Reveal effect="up" duration={800} amount={0} className="max-w-[430px]">
          <h1
            id="hero-title"
            className="text-[clamp(2.25rem,7vw,3.5rem)] leading-[1.06] font-extrabold tracking-tight uppercase"
          >
            If it flies,
            <br />
            <span className="text-(--accent)">
              we can
              <br />
              help you!
            </span>
          </h1>

          {/* prev: className="mt-6 text-sm leading-relaxed text-(--text)" */}
          <p className="mt-6 text-base leading-relaxed text-(--text)">{homeContent.heroIntro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
           
            <Button
              href={ROUTES.contact}
              variant="outline"
              iconLeft={<Icon name="chat" size={16} />}
            >
              Contact Us
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Photo stacks under the copy on phones. */}
      <div className="relative h-52 md:hidden">
        <HeroCarousel images={heroImageSets.home} sizes="100vw" />
      </div>
    </section>
  );
}
