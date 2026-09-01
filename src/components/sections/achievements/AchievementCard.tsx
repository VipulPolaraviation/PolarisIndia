import { Button, Card, Icon, IconBadge } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types";

/**
 * One project tile: category, title, summary, metrics, tags and an optional link.
 *
 * `linkHref` overrides the entry's own link, which the home page preview uses to
 * send every card through to the full Our Achievements page.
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
  const href = linkHref ?? item.href;
  return (
    <Card interactive className="flex h-full flex-col gap-4 p-6">
      <div className="flex items-start justify-between gap-4">
        <IconBadge name={item.icon ?? "badge-check"} />
        {item.year ? (
          <span className="rounded-full border border-(--border) px-2.5 py-1 text-[11px] font-medium text-(--text-muted)">
            {item.year}
          </span>
        ) : null}
      </div>

      <div>
        <p className="text-[11px] font-semibold tracking-[0.12em] text-(--accent) uppercase">
          {item.category}
        </p>
        <h3 className="mt-1.5 text-base leading-snug font-semibold">{item.title}</h3>
      </div>

      <p className={cn("text-[13px] leading-relaxed text-(--text)", clamp && "line-clamp-4")}>
        {item.summary}
      </p>

      {item.metrics && item.metrics.length > 0 ? (
        <dl className="grid grid-cols-2 gap-3 border-t border-(--border) pt-4">
          {item.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-[11px] text-(--text-muted)">{metric.label}</dt>
              <dd className="text-sm font-semibold text-(--heading)">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {item.tags.length > 0 ? (
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-(--tint) px-2 py-1 text-[11px] font-medium text-(--accent)"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      {href ? (
        <Button
          href={href}
          variant="ghost"
          size="sm"
          className="-ml-3 self-start"
          iconRight={<Icon name="arrow-up-right" size={14} />}
        >
          {linkLabel}
        </Button>
      ) : null}
    </Card>
  );
}
