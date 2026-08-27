import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import type { IconName } from "./registry";

type BadgeTone = "tint" | "solid" | "outline";
type BadgeSize = "sm" | "md" | "lg";

const box: Record<BadgeSize, string> = {
  sm: "size-10",
  md: "size-12",
  lg: "size-16",
};

const glyph: Record<BadgeSize, number> = { sm: 18, md: 22, lg: 28 };

/** The tinted circle that sits behind almost every icon in the mockups. */
export function IconBadge({
  name,
  tone = "tint",
  size = "md",
  className,
}: {
  name: IconName;
  tone?: BadgeTone;
  size?: BadgeSize;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full",
        box[size],
        tone === "tint" && "bg-(--tint) text-(--accent)",
        tone === "solid" && "bg-(--accent) text-white",
        tone === "outline" &&
          "border border-(--accent)/25 bg-(--card) text-(--accent)",
        className,
      )}
    >
      <Icon name={name} size={glyph[size]} />
    </span>
  );
}
