import Image from "next/image";
import { Card, Container, Divider, IconBadge } from "@/components/ui";
import type { ServiceAbout as ServiceAboutContent } from "@/types";

/**
 * Prose block beside a photo (Scheduled Operators) or a large tinted icon
 * (NSOP). Multiple headed blocks stack inside one card.
 */
export function ServiceAbout({ about }: { about: ServiceAboutContent }) {
  const prose = (
    <div className="space-y-6">
      {about.blocks.map((block, index) => (
        <div key={block.heading ?? index} className="space-y-3">
          {index > 0 ? <Divider className="mb-6" /> : null}
          {block.heading ? (
            <h2 className="text-base font-semibold text-(--accent)">{block.heading}</h2>
          ) : null}
          {block.paragraphs.map((paragraph) => (
            /* prev: className="text-[13px] leading-relaxed text-(--text)" */
            <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-(--text)">
              {paragraph}
            </p>
          ))}
        </div>
      ))}

      {about.footnote ? (
        /* prev: className="text-[13px] leading-relaxed text-(--text)" */
        <p className="text-base leading-relaxed text-(--text)">
          {about.footnote.before}
          <a
            href={about.footnote.linkHref}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-(--accent) underline"
          >
            {about.footnote.linkLabel}
          </a>
          {about.footnote.after}
        </p>
      ) : null}
    </div>
  );

  if (about.icon) {
    return (
      <Container as="section" aria-label="About this service" className="py-8">
        <Card className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[8.75rem_1fr] lg:gap-10 lg:p-9">
          <IconBadge name={about.icon} size="lg" className="size-20 self-start sm:size-24 lg:size-28" />
          {prose}
        </Card>
      </Container>
    );
  }

  return (
    <Container as="section" aria-label="About this service" className="py-10">
      <div className="grid gap-8 lg:grid-cols-[17.5rem_1fr] lg:gap-10">
        {about.image ? (
          <div className="relative h-64 overflow-hidden rounded-card lg:h-full lg:min-h-72">
            <Image
              src={about.image}
              alt={about.imageAlt ?? ""}
              fill
              sizes="(min-width: 100em) 17vw, (min-width: 1024px) 280px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        {/* prev: className="lg:text-justify" — justified text has no hyphenation in
            browsers, so long DGCA paragraphs opened rivers of white space. */}
        <div>{prose}</div>
      </div>
    </Container>
  );
}
