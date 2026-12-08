import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
// prev: import { AchievementsBoard, ApproachSteps, FeaturedAchievement } from "...";
// ApproachSteps ("How we deliver") removed on request.
import {
  AchievementsBoard,
  FeaturedAchievement,
} from "@/components/sections/achievements";
import { CTABand, PageHero } from "@/components/sections/shared";
// prev: Container, StatCard and Stagger were imported here for the stat row.
import { achievementsContent, publishedAchievements } from "@/content/achievements";
import { heroImageSets } from "@/config/hero-images";

export const metadata: Metadata = pageMetadata({
  path: "/it-solution",
  title: "Aviation Compliance Software",
  description:
    "Aviation compliance software built by Polaris Aviation — crew rostering, ATC resource management, radiotelephony training and regulatory research tools.",
});

export default function OurAchievementsPage() {
  const featured = publishedAchievements.filter((item) => item.featured);

  return (
    <>
      <PageHero
        title={achievementsContent.heading}
        /* prev: paragraphs={[achievementsContent.intro]} — the "A record of the
           work we have delivered…" lede, removed on request. The string stays
           in the content file because `metadata.description` still uses it. */
        paragraphs={[]}
        image={achievementsContent.hero.image}
        imageAlt={achievementsContent.hero.imageAlt}
        images={heroImageSets.achievements}
        titleId="achievements-title"
      />

      {/* PREVIOUS — the "By the numbers" stat cards (80+ years / 40,000+ hours /
          5+ professionals), removed on request. `achievementsContent.stats` is
          untouched, so restoring is a paste:

      <Container as="section" aria-label="By the numbers" className="py-10">
        <Stagger className="grid gap-5 sm:grid-cols-3" step={110}>
          {achievementsContent.stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} align="left" />
          ))}
        </Stagger>
      </Container>
      */}

      {featured.map((item) => (
        <FeaturedAchievement key={item.slug} item={item} />
      ))}

      <AchievementsBoard />
      {/* prev: <ApproachSteps /> — the "How we deliver" four-step row. */}

      <CTABand closing={achievementsContent.closing} />
    </>
  );
}
