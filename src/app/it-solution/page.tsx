import type { Metadata } from "next";
import {
  AchievementsBoard,
  ApproachSteps,
  FeaturedAchievement,
} from "@/components/sections/achievements";
import { CTABand, PageHero } from "@/components/sections/shared";
import { Container } from "@/components/ui";
import { StatCard } from "@/components/common/StatCard";
import { Stagger } from "@/components/motion";
import { achievementsContent, publishedAchievements } from "@/content/achievements";
import { heroImageSets } from "@/config/hero-images";

export const metadata: Metadata = {
  title: "IT Solutions",
  description: achievementsContent.intro,
};

export default function OurAchievementsPage() {
  const featured = publishedAchievements.filter((item) => item.featured);

  return (
    <>
      <PageHero
        title={achievementsContent.heading}
        paragraphs={[achievementsContent.intro]}
        image={achievementsContent.hero.image}
        imageAlt={achievementsContent.hero.imageAlt}
        images={heroImageSets.achievements}
        titleId="achievements-title"
      />

      <Container as="section" aria-label="By the numbers" className="py-10">
        <Stagger className="grid gap-5 sm:grid-cols-3" step={110}>
          {achievementsContent.stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} align="left" />
          ))}
        </Stagger>
      </Container>

      {featured.map((item) => (
        <FeaturedAchievement key={item.slug} item={item} />
      ))}

      <AchievementsBoard />
      <ApproachSteps />

      <CTABand closing={achievementsContent.closing} />
    </>
  );
}
