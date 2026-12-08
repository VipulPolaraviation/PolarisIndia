// prev: import Image from "next/image";  — only the team photo used it.
// prev: import { StatCard } from "@/components/common/StatCard";
// prev: import { Reveal, Stagger } from "@/components/motion";
import { Reveal } from "@/components/motion";
import { Container } from "@/components/ui";
import { aboutContent } from "@/content/about";

/**
 * Team statement, centred — deliberately the same treatment as the home page's
 * "The Polaris Team" band in sections/home/TeamStats.tsx.
 *
 * Both sections started as a two-column grid whose right column (the photo here,
 * the stat cards there) was later removed, which left the copy squeezed into a
 * narrow left column with most of the row empty. The home page had already been
 * reworked into a centred band; this matches it so the same heading does not
 * appear in two different layouts across the site.
 *
 * The band is full-bleed with the copy constrained inside, so `Container` moves
 * from the section itself to the inner wrapper.
 */
export function AboutTeam() {
  // prev: const { team, stats } = aboutContent;  — `stats` fed the removed cards.
  const { team } = aboutContent;

  return (
    <section
      id="team"
      aria-labelledby="about-team"
      className="relative scroll-mt-28 overflow-hidden border-y border-(--border) bg-(--page-alt) py-14 sm:py-16 lg:py-20"
    >
      {/* Mirrored dot fields, so the centred copy sits between them rather than
          off to one side of a single field. */}
      <div className="dot-grid pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-30 [mask-image:linear-gradient(to_left,#000,transparent)]" />
      <div className="dot-grid pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-30 [mask-image:linear-gradient(to_right,#000,transparent)]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--accent)/5 blur-3xl" />

      {/* prev: <Container as="section" ... className="scroll-mt-28 py-10"> wrapping
          a two-column grid:
          className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center" */}
      <Container className="relative">
        <Reveal effect="up" className="mx-auto max-w-[46rem] text-center">
          <h2 id="about-team" className="text-[clamp(1.75rem,4vw,2.25rem)] font-bold">
            {team.title}
          </h2>
          <span className="short-rule mt-4 mx-auto" />
          {/* Measure capped so the line length stays readable when centred. */}
          <p className="mx-auto mt-6 max-w-[62ch] text-base leading-[1.8] text-(--text)">
            {team.body}
          </p>
        </Reveal>

        {/* PREVIOUS — the team photo, removed on request. `aboutContent.team`
            still carries `image` and `imageAlt`, so restoring is a paste:

        <Reveal effect="left" className="relative h-60 overflow-hidden rounded-card sm:h-72">
          <Image
            src={team.image}
            alt={team.imageAlt}
            fill
            sizes="(min-width: 1024px) 620px, 100vw"
            className="object-cover"
          />
        </Reveal>
        */}

        {/* PREVIOUS — the three stat cards (5+ professionals / 80+ years /
            40,000+ hours), removed on request. `aboutContent.stats` is untouched,
            so restoring is a paste (note align="left" would need revisiting now
            that the band is centred):

        <Stagger className="mt-8 grid gap-5 sm:grid-cols-3" step={110}>
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} align="left" />
          ))}
        </Stagger>
        */}
      </Container>
    </section>
  );
}
