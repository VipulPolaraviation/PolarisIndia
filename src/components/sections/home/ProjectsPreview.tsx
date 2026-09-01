import { AchievementCard } from "@/components/sections/achievements";
import { Reveal, Stagger } from "@/components/motion";
import { Button, Container, Icon, SectionHeading } from "@/components/ui";
import { publishedAchievements } from "@/content/achievements";
import { ROUTES } from "@/lib/constants";

/** How many projects the landing page previews before sending you onward. */
const PREVIEW_COUNT = 3;

/**
 * Landing-page window onto Our Achievements: the first few delivered systems,
 * every card linking through to the full page.
 */
export function ProjectsPreview() {
  const items = publishedAchievements.slice(0, PREVIEW_COUNT);
  if (items.length === 0) return null;

  const remaining = publishedAchievements.length - items.length;

  return (
    <section className="relative overflow-hidden bg-(--page-alt) py-14 lg:py-16">
      <div className="dot-grid pointer-events-none absolute inset-y-0 left-0 w-1/4 opacity-40" />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Our Achievements"
            title="Systems we have delivered"
            subtitle="Beyond consultancy, we build the software that keeps compliance running — rostering, duty-limit checking, training and examination platforms."
          />
        </Reveal>

        <Stagger className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3" step={90}>
          {items.map((item) => (
            <AchievementCard
              key={item.slug}
              item={item}
              clamp
              linkHref={ROUTES.achievements}
              linkLabel="Read more"
            />
          ))}
        </Stagger>

        <Reveal delay={220} className="mt-9 flex justify-center">
          <Button
            href={ROUTES.achievements}
            size="lg"
            iconRight={<Icon name="arrow-right" size={18} />}
          >
            {remaining > 0
              ? `See all ${publishedAchievements.length} projects`
              : "See our achievements"}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
