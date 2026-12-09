import Image from "next/image";
import { Button, Card, Icon, IconBadge } from "@/components/ui";
import type { ServiceSummary } from "@/types";

/** One tile in the home page services strip: photo, overlapping icon, CTA. */
export function ServiceCard({ service }: { service: ServiceSummary }) {
  return (
    <Card interactive className="group/card flex h-full flex-col overflow-hidden pb-5">
      <div className="relative h-36 w-full sm:h-40 xl:h-44">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 100em) 23vw, (min-width: 1536px) 300px, (min-width: 1280px) 20vw, (min-width: 768px) 33vw, (min-width: 440px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col items-center gap-4 px-5 pt-5 text-center">
        <IconBadge
          name={service.icon}
          size="md"
          className="shrink-0 bg-(--tint) text-(--accent)"
        />
        <h3 className="text-base leading-snug font-semibold">{service.title}</h3>
        <Button
          href={service.href}
          variant="outline"
          size="sm"
          className="mt-auto w-full sm:h-10"
          iconRight={<Icon name="arrow-right" size={14} />}
        >
          learn more
        </Button>
      </div>
    </Card>
  );
}
