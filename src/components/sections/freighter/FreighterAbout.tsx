import Image from "next/image";
import { Container } from "@/components/ui";
import { freighterContent } from "@/content/services/freighter-operations";

/**
 * "About this service" — a fixed-width photo beside the prose.
 *
 * Design widths: 280px column on desktop, 230px from 1000px down, then a single
 * column below 768px where the figure becomes a 210px-tall banner. The image is
 * the same photograph as the hero, cropped differently via object-position.
 *
 * The prose must stay inside one wrapper: the parent is a two-column grid, so
 * bare <p> siblings would each become their own grid cell.
 */
export function FreighterAbout() {
  const { about } = freighterContent;

  return (
    <Container
      as="section"
      aria-label="About freighter operations"
      className="grid gap-6 py-9 md:grid-cols-[230px_1fr] md:gap-7 md:py-12 lg:grid-cols-[17.5rem_1fr] lg:gap-10"
    >
      <figure className="relative m-0 h-[210px] overflow-hidden rounded-2xl md:h-full md:min-h-[290px]">
        <Image
          src={about.image}
          alt={about.imageAlt}
          fill
          sizes="(min-width: 100em) 17vw, (min-width: 1024px) 280px, (min-width: 768px) 230px, 100vw"
          /* prev: object-[center_42%] md:object-[36%_bottom] — those offsets were
             tuned for the old nose-door photo, which shared this slot with the
             hero. The replacement is a whole aircraft centred on its canvas, so
             any offset pushes it out of frame. */
          className="object-cover object-center"
        />
      </figure>

      <div>
        {about.paragraphs.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="mb-4 text-base leading-[1.65] text-(--text) md:text-[1.055rem]"
          >
            {paragraph}
          </p>
        ))}

        <p className="mb-0 text-base leading-[1.65] text-(--text) md:text-[1.055rem]">
          {about.footnote.before}
          <a
            href={about.footnote.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--accent) underline underline-offset-[3px]"
          >
            {about.footnote.linkLabel}
          </a>
          {about.footnote.after}
        </p>
      </div>
    </Container>
  );
}
