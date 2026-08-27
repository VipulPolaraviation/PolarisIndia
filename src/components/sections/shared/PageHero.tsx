import Image from "next/image";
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
  titleId = "page-title",
  size = "md",
}: {
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  titleId?: string;
  size?: "md" | "lg";
}) {
  return (
    <section
      aria-labelledby={titleId}
      className="relative overflow-hidden bg-linear-to-br from-(--hero-from) to-(--hero-to)"
    >
      <Reveal
        effect="right"
        duration={1100}
        amount={0}
        className="absolute inset-y-0 right-0 hidden w-[55%] md:block [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]"
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="60vw"
          className="object-cover"
        />
      </Reveal>

      <div
        className={cn(
          "relative mx-auto max-w-295 px-5 sm:px-8",
          size === "lg" ? "py-16 lg:py-24" : "py-12 lg:py-16",
        )}
      >
        <Reveal effect="up" duration={800} amount={0} className="max-w-[420px]">
          <span className="short-rule mb-4" />
          <h1 id={titleId} className="text-4xl font-bold sm:text-5xl">
            {title}
          </h1>
          <div className="mt-5 space-y-4">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-sm leading-relaxed text-(--text)">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="relative h-48 md:hidden">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}
