import Image from "next/image";
// prev: import { StatCard } from "@/components/common/StatCard";
// prev: import { Reveal, Stagger } from "@/components/motion";
import { Reveal } from "@/components/motion";
import { Container } from "@/components/ui";
import { aboutContent } from "@/content/about";

/** Team copy beside the team photo. The stat cards that sat underneath are gone. */
export function AboutTeam() {
  // prev: const { team, stats } = aboutContent;  — `stats` fed the removed cards.
  const { team } = aboutContent;

  return (
    <Container as="section" id="team" aria-labelledby="about-team" className="scroll-mt-28 py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center">
        <Reveal effect="right">
          <h2 id="about-team" className="text-2xl font-bold sm:text-[28px]">
            {team.title}
          </h2>
          <span className="short-rule mt-3" />
          {/* prev: className="mt-5 text-[13px] leading-relaxed text-(--text)" */}
          <p className="mt-5 text-base leading-relaxed text-(--text)">{team.body}</p>
        </Reveal>

        <Reveal effect="left" className="relative h-60 overflow-hidden rounded-card sm:h-72">
          <Image
            src={team.image}
            alt={team.imageAlt}
            fill
            sizes="(min-width: 1024px) 620px, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>

      {/* PREVIOUS — the three stat cards (5+ professionals / 80+ years /
          40,000+ hours), removed on request. `aboutContent.stats` is untouched,
          so restoring is a paste:

      <Stagger className="mt-8 grid gap-5 sm:grid-cols-3" step={110}>
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} align="left" />
        ))}
      </Stagger>
      */}
    </Container>
  );
}
