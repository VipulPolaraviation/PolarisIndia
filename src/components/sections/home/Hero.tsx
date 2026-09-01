import Image from "next/image";
import { Reveal } from "@/components/motion";
import { Button, Icon } from "@/components/ui";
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
      className="relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to)"
    >
      <Reveal
        effect="right"
        duration={1100}
        amount={0}
        className="absolute inset-y-0 right-0 hidden w-[62%] md:block [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]"
      >
        <Image
          src="/images/home/home_hero_runway.jpg"
          alt="Airliner lined up on the runway"
          fill
          priority
          sizes="65vw"
          className="object-cover"
        />
      </Reveal>

      <div className="relative mx-auto max-w-295 px-5 py-14 sm:px-8 lg:py-20">
        <Reveal effect="up" duration={800} amount={0} className="max-w-[430px]">
          <h1
            id="hero-title"
            className="text-4xl leading-[1.08] font-extrabold tracking-tight uppercase sm:text-5xl"
          >
            If it flies,
            <br />
            <span className="text-(--accent)">
              we can
              <br />
              help you!
            </span>
          </h1>

          <p className="mt-6 text-sm leading-relaxed text-(--text)">{homeContent.heroIntro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={ROUTES.scheduledOperators} iconRight={<Icon name="arrow-right" size={16} />}>
              Explore Our Services
            </Button>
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
        <Image
          src="/images/home/home_hero_runway.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
