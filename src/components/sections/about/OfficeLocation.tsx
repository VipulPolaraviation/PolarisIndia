import Image from "next/image";
import { Reveal } from "@/components/motion";
import { Card, Container, DotGrid, Icon, IconBadge } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";
import { contactContent } from "@/content/contact";

/**
 * Office and map in one card.
 *
 * Replaces the old About "Our Office" card and the Contact page's separate map
 * band. Both printed the full address, and on the merged page that would have
 * been the third and fourth copy of it — the contact panel above and the footer
 * already carry it, so this block orients the visitor instead.
 */
export function OfficeLocation() {
  const { map } = contactContent;
  const { office } = aboutContent;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${siteConfig.address.line1} ${siteConfig.address.line2} ${siteConfig.address.line3}`,
  )}`;

  return (
    <Container as="section" id="location" aria-labelledby="location-title" className="scroll-mt-28 py-10">
      <Card
        as={Reveal}
        tone="band"
        flat
        className="relative grid overflow-hidden lg:grid-cols-[1.15fr_1fr]"
      >
        <div className="relative h-64 lg:h-full lg:min-h-72">
          <Image
            src={map.image}
            alt={map.imageAlt}
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="relative flex flex-col gap-5 p-8 lg:p-10">
          <DotGrid corner="top-right" size="size-20" />

          <div className="flex items-center gap-4">
            <div className="relative hidden h-20 w-16 shrink-0 overflow-hidden rounded-lg sm:block">
              <Image
                src={office.image}
                alt={office.imageAlt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
              <IconBadge name="location" size="sm" className="mb-2 sm:hidden" />
              <h2 id="location-title" className="text-lg font-bold">
                {office.title}
              </h2>
              <p className="mt-1 text-[13px] text-(--text)">{siteConfig.address.line3}</p>
            </div>
          </div>

          <p className="max-w-sm text-[13px] leading-relaxed text-(--text)">
            We are on the lower ground floor in Nizamuddin East, a few minutes from Nizamuddin
            station. Visits are by appointment — call ahead and we will make sure the right person
            is in.
          </p>

          <a
            href={mapsHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-(--accent) hover:underline"
          >
            Open in Maps
            <Icon name="arrow-up-right" size={14} />
          </a>
        </div>
      </Card>
    </Container>
  );
}
