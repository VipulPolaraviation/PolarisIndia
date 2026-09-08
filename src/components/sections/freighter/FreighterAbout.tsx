import Image from "next/image";
import { Button, Card, Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { freighterContent } from "@/content/services";

export function FreighterAbout() {
  const { about } = freighterContent;

  return (
    <Container as="section" aria-labelledby="freighter-about" className="py-8">
      <Card as={Reveal} className="grid gap-8 p-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-6">
        <div className="relative h-60 overflow-hidden rounded-xl lg:h-full lg:min-h-64">
          <Image
            src={about.image}
            alt={about.imageAlt}
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="p-2 lg:py-6">
          <h2 id="freighter-about" className="text-2xl font-bold">
            {about.title}
          </h2>
          <span className="short-rule mt-3" />
          {/* prev: className="mt-5 text-[13px] leading-relaxed text-(--text)" */}
          <p className="mt-5 text-base leading-relaxed text-(--text)">{about.body}</p>
          <div className="mt-7">
            <Button href={about.ctaHref}>{about.ctaLabel}</Button>
          </div>
        </div>
      </Card>
    </Container>
  );
}
