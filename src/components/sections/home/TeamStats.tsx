import Image from "next/image";
import { StatCard } from "@/components/common/StatCard";
import { Reveal, Stagger } from "@/components/motion";
import { homeContent } from "@/content/home";

/** Copy on the left, three stat cards on the right, tower photo bleeding in. */
export function TeamStats() {
  return (
    <section
      aria-labelledby="team-title"
      className="relative overflow-hidden bg-(--page-alt) py-14 lg:py-16"
    >
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-40" />

      <div className="relative mx-auto grid max-w-295 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
        <Reveal effect="right">
          <h2 id="team-title" className="text-2xl font-bold sm:text-[28px]">
            The Polaris Team
          </h2>
          <span className="short-rule mt-3" />
          <p className="mt-5 max-w-md text-[13px] leading-relaxed text-(--text)">
            {homeContent.team}
          </p>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-3" step={110}>
          {homeContent.stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </Stagger>
      </div>

      <Image
        src="/images/home/home_airport_tower.jpg"
        alt=""
        width={154}
        height={276}
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 hidden w-32 opacity-90 2xl:block"
      />
    </section>
  );
}
