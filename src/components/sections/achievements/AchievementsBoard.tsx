import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { publishedAchievements } from "@/content/achievements";
import { AchievementGrid } from "./AchievementGrid";

/** Grid section wrapper. Renders nothing while the content file has no entries. */
export function AchievementsBoard() {
  const items = publishedAchievements.filter((item) => !item.featured);
  if (items.length === 0) return null;

  return (
    <Container as="section" aria-labelledby="projects" className="py-12">
      <Reveal>
        <SectionHeading title="Projects & Milestones" flanked uppercase />
      </Reveal>
      <div className="mt-9">
        <AchievementGrid items={items} />
      </div>
    </Container>
  );
}
