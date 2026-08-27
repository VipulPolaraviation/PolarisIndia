import Image from "next/image";
import { Reveal } from "@/components/motion";
import { Card, DotGrid, IconBadge } from "@/components/ui";
import { homeContent } from "@/content/home";

/** White card that rides up over the hero, photo left, mission copy right. */
export function Mission() {
  return (
    <section aria-labelledby="mission-title" className="relative z-10 -mt-8 px-5 sm:px-8 lg:-mt-12">
      <Card as={Reveal} className="relative mx-auto grid max-w-295 gap-8 overflow-hidden p-6 lg:grid-cols-[300px_1fr] lg:p-8">
        <DotGrid corner="top-right" size="size-28" />

        <div className="relative h-52 overflow-hidden rounded-xl lg:h-full lg:min-h-56">
          <Image
            src="/images/home/home_mission_wing.png"
            alt="Aircraft wing above the clouds"
            fill
            sizes="(min-width: 1024px) 300px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="relative lg:border-l lg:border-(--border) lg:pl-8">
          <div className="flex items-center gap-4">
            <IconBadge name="target" />
            <h2 id="mission-title" className="text-xl font-bold tracking-tight uppercase sm:text-2xl">
              Our Mission
            </h2>
          </div>
          <p className="mt-5 max-w-2xl text-[13px] leading-relaxed text-(--text)">
            {homeContent.mission}
          </p>
        </div>
      </Card>
    </section>
  );
}
