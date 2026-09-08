import Image from "next/image";
import { Container, Icon } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { cplAtplContent } from "@/content/services";

/** Pale banner with a climbing-aircraft motif and the pilot photo on the right. */
export function CplBanner() {
  const { banner } = cplAtplContent;

  return (
    <Container as="section" aria-labelledby="cpl-banner" className="py-6">
      <Reveal className="relative grid overflow-hidden rounded-card bg-linear-to-br from-(--hero-from) to-(--hero-to) lg:grid-cols-[1fr_360px]">
        <div className="relative px-7 py-12 lg:px-10">
          <Icon name="plane" size={34} className="mb-8 rotate-[-20deg] text-(--accent)" />
          <h2 id="cpl-banner" className="text-3xl leading-tight font-bold sm:text-[40px]">
            <span className="block">{banner.title[0]}</span>
            <span className="block text-(--accent)">{banner.title[1]}</span>
          </h2>
          {/* prev: className="mt-5 max-w-md text-sm leading-relaxed text-(--text)" */}
          <p className="mt-5 max-w-md text-base leading-relaxed text-(--text)">{banner.body}</p>
        </div>

        <div className="relative h-64 lg:h-auto">
          <Image
            src={banner.image}
            alt={banner.imageAlt}
            fill
            sizes="(min-width: 1024px) 360px, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </Container>
  );
}
