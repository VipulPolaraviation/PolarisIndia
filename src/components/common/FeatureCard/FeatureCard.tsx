import { Card, DotGrid, IconBadge } from "@/components/ui";
import { ExpandableCopy } from "./ExpandableCopy";
import { cn } from "@/lib/utils";
import type { Feature } from "@/types";

interface FeatureCardProps {
  feature: Feature;
  /** "Why Polaris?" cards use uppercase titles and a rule under the copy. */
  uppercaseTitle?: boolean;
  rule?: boolean;
  dots?: boolean;
  align?: "left" | "center";
  /** "row" puts the icon beside the text, as on Freighter Operations. */
  layout?: "stack" | "row";
  iconTone?: "tint" | "solid" | "outline";
  /** Opts into the pointer hover lift. */
  interactive?: boolean;
  /** Small label pinned to the top-right corner, e.g. a step number. */
  badge?: string;
  /** Reveals feature.paragraphs behind a "Read more" toggle. */
  expandable?: boolean;
  className?: string;
}

/** Used by "Why Polaris?", the service highlight rows and the support grids. */
export function FeatureCard({
  feature,
  uppercaseTitle = false,
  rule = false,
  dots = false,
  align = "left",
  layout = "stack",
  iconTone = "tint",
  interactive = false,
  badge,
  expandable = false,
  className,
}: FeatureCardProps) {
  const row = layout === "row";

  return (
    <Card
      interactive={interactive}
      className={cn(
        "relative h-full overflow-hidden p-6",
        row ? "flex gap-4" : "flex flex-col gap-4",
        !row && align === "center" && "items-center text-center",
        className,
      )}
    >
      {dots ? <DotGrid corner="top-right" size="size-14" /> : null}
      {badge ? (
        <span className="absolute top-5 right-5 text-sm font-bold text-(--border)">{badge}</span>
      ) : null}
      <IconBadge name={feature.icon} tone={iconTone} className={row ? "shrink-0" : undefined} />

      <div className={cn(row ? "min-w-0" : "flex flex-1 flex-col gap-4", !row && align === "center" && "items-center")}>
        <h3
          className={cn(
            // prev: "text-sm font-semibold" — card heading was smaller than its own body copy.
            "text-base font-semibold",
            uppercaseTitle && "tracking-[0.03em] uppercase",
          )}
        >
          {feature.title}
        </h3>
        {expandable && feature.paragraphs && feature.paragraphs.length > 1 ? (
          <ExpandableCopy paragraphs={[...feature.paragraphs]} className={row ? "mt-2" : undefined} />
        ) : (
          /* prev: cn("text-[13px] leading-relaxed text-(--text)", row && "mt-2") */
          <p className={cn("text-base leading-relaxed text-(--text)", row && "mt-2")}>
            {feature.description}
          </p>
        )}
        {rule ? <span className={cn("short-rule mt-auto", align === "center" && "mx-auto")} /> : null}
      </div>
    </Card>
  );
}
