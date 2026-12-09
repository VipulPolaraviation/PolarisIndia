import Image from "next/image";
// prev: import { BackToHome } from "@/components/layout/BackToHome";  — removed with the button.
import { HeroCarousel } from "@/components/ui";
import type { HeroImageItem } from "@/config/hero-images";
import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Inner-page hero: title and lede on a pale wash, photo cut diagonally on the
 * right. Used by Contact Us and About Us.
 */
export function PageHero({
  title,
  paragraphs,
  image,
  imageAlt,
  images,
  titleId = "page-title",
  size = "md",
}: {
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  images?: readonly HeroImageItem[];
  titleId?: string;
  size?: "md" | "lg";
}) {
  return (
    <section
      aria-labelledby={titleId}
      /* md:min-h — the photo is a 55%-wide band whose height comes entirely
         from the text column beside it. On IT Solutions, which has a title and
         no lede, that left the band 209px tall at 1440 and 241px at 1920: a
         4.4:1 letterbox that object-cover had to crop the photo to a sliver.
         A floor keeps every hero a sane shape. Pages whose copy is already
         taller than this are untouched. Mobile is excluded: there the photo is
         a separate h-48 block below the text, not beside it. */
      className="photo-hero relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to) md:min-h-[330px] lg:min-h-[390px]"
    >
      <Reveal
        effect="right"
        duration={1100}
        amount={0}
        className="photo-hero-media absolute inset-y-0 right-0 hidden w-[55%] md:block [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]"
      >
        {images ? (
          <HeroCarousel images={images} sizes="(min-width: 100em) 50vw, 60vw" />
        ) : (
          <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 100em) 50vw, 60vw" className="object-cover" />
        )}
      </Reveal>

      <div
        className={cn(
          "photo-hero-copy relative mx-auto max-w-295 px-5 sm:px-8 2xl:max-w-(--wide-content) 2xl:px-10",
          size === "lg" ? "py-12 sm:py-16 lg:py-24 2xl:py-28" : "py-10 sm:py-12 lg:py-16 2xl:py-20",
        )}
      >
        <Reveal effect="up" duration={800} amount={0} className="max-w-[420px]">
          {/* prev: <BackToHome /> — the "Back to Home" button, removed on request. */}
          <span className="short-rule mb-4" />
          <h1 id={titleId} className="text-[clamp(2.25rem,7vw,3.5rem)] leading-[1.1] font-bold">
            {title}
          </h1>
          {/* prev: this wrapper always rendered. Guarded now, so a hero with no
              lede (IT Solutions) does not leave an empty mt-5 spacer. */}
          <div className={paragraphs.length > 0 ? "mt-5 space-y-4" : undefined}>
            {paragraphs.map((paragraph) => (
              /* prev: className="text-sm leading-relaxed text-(--text)" */
              <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-(--text)">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="relative h-48 md:hidden">
        {images ? (
          <HeroCarousel images={images} sizes="100vw" />
        ) : (
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        )}
      </div>
    </section>
  );
}
