import { StatCard } from "@/components/common/StatCard";
import { Reveal, Stagger } from "@/components/motion";
import { homeContent } from "@/content/home";

/** Focused team statement with the experience figures alongside it. */
export function TeamStats() {
  return (
    <section
      aria-labelledby="team-title"
      className="relative overflow-hidden border-y border-(--border) bg-(--page-alt) py-14 sm:py-16 lg:py-20"
    >
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-35 [mask-image:linear-gradient(to_left,#000,transparent)]" />
      <div className="pointer-events-none absolute top-1/2 left-0 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--accent)/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-295 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12 2xl:max-w-7xl 2xl:px-10">
        <Reveal effect="right" className="max-w-xl">
          <h2 id="team-title" className="text-[clamp(1.75rem,4vw,2.25rem)] font-bold">
            The Polaris Team
          </h2>
          <span className="short-rule mt-3" />
          <p className="mt-6 text-sm leading-[1.8] text-(--text)">
            {homeContent.team}
          </p>
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-3 lg:gap-5" step={110}>
          {homeContent.stats.map((stat) => (
            <StatCard
              key={stat.label}
              stat={stat}
              className="bg-(--card)/90 backdrop-blur-sm"
            />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
