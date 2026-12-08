// prev: import { StatCard } from "@/components/common/StatCard";
// prev: import { Reveal, Stagger } from "@/components/motion";
import { Reveal } from "@/components/motion";
import { homeContent } from "@/content/home";

/**
 * Team statement, centred.
 *
 * It used to be a two-column grid — copy at 0.9fr, stat cards at 1.35fr. With
 * the stat cards gone the copy was left squeezed into the narrow left column
 * with 60% of the band empty beside it, so the band is now one centred column.
 */
export function TeamStats() {
  return (
    <section
      aria-labelledby="team-title"
      className="relative overflow-hidden border-y border-(--border) bg-(--page-alt) py-14 sm:py-16 lg:py-20"
    >
      {/* prev: one dot field on the right half. Mirrored, so the centred copy sits
          between them instead of off to one side of a single field. */}
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-30 [mask-image:linear-gradient(to_left,#000,transparent)]" />
      <div className="dot-grid pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-30 [mask-image:linear-gradient(to_right,#000,transparent)]" />
      {/* prev: "... top-1/2 left-0 size-80 -translate-x-1/2 ..." — the glow hugged the
          left edge to balance the stat cards on the right. Centred now. */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--accent)/5 blur-3xl" />

      {/* prev: className="... grid ... lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12 ..."
          with <Reveal effect="right" className="max-w-xl"> as the only child. */}
      <div className="relative mx-auto max-w-295 px-5 sm:px-8 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px] 2xl:px-10">
        <Reveal effect="up" className="mx-auto max-w-[46rem] text-center">
          <h2 id="team-title" className="text-[clamp(1.75rem,4vw,2.25rem)] font-bold">
            The Polaris Team
          </h2>
          <span className="short-rule mt-4 mx-auto" />
          {/* Measure capped so the line length stays readable when centred. */}
          <p className="mx-auto mt-6 max-w-[62ch] text-base leading-[1.8] text-(--text)">
            {homeContent.team}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
