import Link from "next/link";
import { Button, Card, Icon, IconBadge } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types";

/**
 * One project tile: category, title, summary, metrics, tags and an optional link.
 *
 * `linkHref` overrides the entry's own link, which the home page preview uses to
 * send every card through to the full IT SOLUTIONS page.
 */
export function AchievementCard({
  item,
  linkHref,
  linkLabel = "View details",
  clamp = false,
}: {
  item: Achievement;
  linkHref?: string;
  linkLabel?: string;
  /** Trims long summaries so a preview row keeps even card heights. */
  clamp?: boolean;
}) {
  // Typography pass: every `text-[11px]` in this file became `text-xs`. 11px is
  // below the 12px floor the rest of the site uses for labels.
  const href = linkHref ?? item.href;

  /**
   * The linked variant: the whole card is one click target.
   *
   * `after:absolute after:inset-0` on the title's link stretches it over the
   * card, so a screen reader hears a single link named after the project while
   * a pointer can click anywhere. The ↗ badge and the footer row are therefore
   * aria-hidden — they are the visual affordance for that one link, not extra
   * links. `linkHref` (used by the home-page preview row) is ignored here,
   * since the entry's own page is the destination either way.
   */
  const isLinked = Boolean(item.href && item.tagline);

  return (
    <Card
      interactive
      className={cn("flex h-full flex-col gap-4 p-6", isLinked && "group/card relative")}
    >
      <div className="flex items-start justify-between gap-4">
        <IconBadge name={item.icon ?? "badge-check"} />
        {isLinked ? (
          <span
            aria-hidden="true"
            className="inline-flex size-10 items-center justify-center rounded-full border border-(--border) text-(--heading) transition-colors duration-200 group-hover/card:border-(--accent) group-hover/card:bg-(--accent) group-hover/card:text-white group-has-[a:focus-visible]/card:border-(--accent) group-has-[a:focus-visible]/card:bg-(--accent) group-has-[a:focus-visible]/card:text-white motion-reduce:transition-none"
          >
            <Icon name="arrow-up-right" size={18} />
          </span>
        ) : item.year ? (
          <span className="rounded-full border border-(--border) px-2.5 py-1 text-xs font-medium text-(--text-muted)">
            {item.year}
          </span>
        ) : null}
      </div>

      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-(--accent) uppercase">
          {item.category}
        </p>
        {/* prev: className="mt-1.5 text-base leading-snug font-semibold" — the card
            body is now text-base too, so the title moves up one step. */}
        <h3 className="mt-1.5 text-lg leading-snug font-semibold">
          {isLinked ? (
            <Link
              href={item.href!}
              data-analytics="copilot_card_click"
              className="rounded-sm outline-none after:absolute after:inset-0 after:z-10 after:rounded-card after:content-['']"
            >
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h3>
        {item.tagline ? (
          <p className="mt-1 font-display text-sm font-medium text-(--accent)">{item.tagline}</p>
        ) : null}
      </div>

      {/* prev: cn("text-[13px] leading-relaxed text-(--text)", clamp && "line-clamp-4") */}
      <p className={cn("text-base leading-relaxed text-(--text)", clamp && "line-clamp-4")}>
        {item.summary}
      </p>

      {item.metrics && item.metrics.length > 0 ? (
        <dl className="grid grid-cols-2 gap-3 border-t border-(--border) pt-4">
          {item.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-xs text-(--text-muted)">{metric.label}</dt>
              <dd className="text-sm font-semibold text-(--heading)">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {/* PREVIOUS — the tag pills ("Crew Rostering", "DGCA FDTL", …), removed on
          request. `item.tags` is still populated in the content file, so putting
          this block back restores them.

      {item.tags.length > 0 ? (
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-(--tint) px-2 py-1 text-xs font-medium text-(--accent)"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
      */}

      {isLinked ? (
        <>
          {item.chips && item.chips.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Libraries">
              {item.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-(--border) bg-(--page-alt) px-2.5 py-0.5 font-display text-xs font-semibold text-(--heading)"
                >
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}

          <span
            aria-hidden="true"
            className="mt-auto inline-flex items-center gap-1.5 border-t border-(--border) pt-4 font-display text-sm font-semibold text-(--accent)"
          >
            {item.exploreLabel ?? "Explore"}
            <Icon name="arrow-right" size={16} />
          </span>
        </>
      ) : href ? (
        <Button
          href={href}
          variant="ghost"
          size="sm"
          /* prev: "-ml-3 self-start" — the removed tag list carried the `mt-auto`
             that pinned this row to the bottom, so it moves here. */
          className="-ml-3 mt-auto self-start"
          iconRight={<Icon name="arrow-up-right" size={14} />}
        >
          {linkLabel}
        </Button>
      ) : null}
    </Card>
  );
}
