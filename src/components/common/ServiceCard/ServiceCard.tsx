import Image from "next/image";
import { Button, Card, Icon, IconBadge } from "@/components/ui";
import type { ServiceSummary } from "@/types";

/** One tile in the home page services strip: photo, overlapping icon, CTA. */
export function ServiceCard({ service }: { service: ServiceSummary }) {
  return (
    <Card interactive className="group/card flex h-full flex-col overflow-hidden pb-5">
      <div className="relative h-28 w-full">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1280px) 190px, (min-width: 640px) 30vw, 45vw"
          className="object-cover transition-transform duration-500 group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
      </div>

      <div className="-mt-6 flex flex-col items-center gap-3 px-4 text-center">
        <IconBadge
          name={service.icon}
          size="sm"
          className="border-4 border-(--card) bg-(--card) text-(--accent)"
        />
        <h3 className="text-[13px] leading-snug font-semibold">{service.title}</h3>
        <Button
          href={service.href}
          variant="outline"
          size="sm"
          className="w-full"
          iconRight={<Icon name="arrow-right" size={14} />}
        >
          learn more
        </Button>
      </div>
    </Card>
  );
}
