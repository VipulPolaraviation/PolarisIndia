import Image from "next/image";
import { Reveal } from "@/components/motion";
import { Card, DotGrid, IconBadge } from "@/components/ui";
import { homeContent } from "@/content/home";

/** White card that rides up over the hero, photo left, mission copy right. */
export function Mission() {
  return (
    <section aria-labelledby="mission-title" className="px-5 py-10 sm:px-8 sm:py-12 lg:py-14">
      <Card as={Reveal} className="relative mx-auto grid max-w-295 gap-6 overflow-hidden p-5 sm:gap-8 sm:p-6 lg:grid-cols-[18.75rem_1fr] lg:p-8 2xl:max-w-(--wide-content)">
        <DotGrid corner="top-right" size="size-28" />

        <div className="relative h-52 overflow-hidden rounded-xl lg:h-full lg:min-h-56">
          <Image
            /* prev: home_mission_wing.webp, alt "Aircraft wing above the
               clouds" — it showed only a wingtip, not an aircraft. */
            src="/images/home/home_mission_aircraft.webp"
            alt="IndiGo Airbus A321neo in flight"
            fill
            sizes="(min-width: 100em) 19vw, (min-width: 1024px) 300px, 100vw"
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
          {/* prev: className="mt-5 max-w-2xl text-[13px] leading-relaxed text-(--text)" */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-(--text)">
            {homeContent.mission}
          </p>
        </div>
      </Card>
    </section>
  );
}
