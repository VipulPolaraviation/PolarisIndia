import Image from "next/image";
import { Container, Icon } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { freighterContent } from "@/content/services";

export function FreighterQuote() {
  const { quote } = freighterContent;

  return (
    <Container as="section" className="py-8">
      <Reveal className="relative grid overflow-hidden rounded-card bg-linear-to-r from-(--hero-from) to-(--hero-to) lg:grid-cols-[1fr_300px]">
        <div className="dot-grid pointer-events-none absolute inset-y-0 left-0 w-32 opacity-50" />

        <div className="relative px-8 py-12 text-center">
          <Icon name="quote" size={30} className="mx-auto mb-4 text-(--accent)" />
          <p className="mx-auto max-w-xl text-xl leading-relaxed font-medium text-(--heading)">
            {quote.text}
          </p>
        </div>

        <div className="relative h-48 lg:h-auto">
          <Image
            src={quote.image}
            alt={quote.imageAlt}
            fill
            sizes="(min-width: 1024px) 300px, 100vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </Container>
  );
}
