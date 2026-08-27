import Image from "next/image";
import { Card, Container, DotGrid, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/config/site";

/** Static map crop beside the address block. */
export function LocationMap() {
  const { map } = contactContent;

  return (
    <Container as="section" aria-labelledby="our-location" className="py-6">
      <Card as={Reveal} tone="band" flat className="relative grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
        <div className="relative h-56 lg:h-full lg:min-h-56">
          <Image
            src={map.image}
            alt={map.imageAlt}
            fill
            sizes="(min-width: 1024px) 620px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="relative flex flex-col items-center justify-center gap-3 p-8 text-center">
          <DotGrid corner="top-right" size="size-20" />
          <IconBadge name="location" />
          <h2 id="our-location" className="text-lg font-bold">
            {map.title}
          </h2>
          <p className="text-[13px] leading-relaxed text-(--text)">
            {siteConfig.address.line1}
            <br />
            {siteConfig.address.line2}
            <br />
            {siteConfig.address.line3}
          </p>
        </div>
      </Card>
    </Container>
  );
}
