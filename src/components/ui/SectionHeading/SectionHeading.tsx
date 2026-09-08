import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: ReactNode;
  eyebrow?: string;
  subtitle?: string;
  align?: "left" | "center";
  /** Short rule under the title, as on "The Polaris Team". */
  rule?: boolean;
  /** Long rules flanking the title, as on "WHY POLARIS?". */
  flanked?: boolean;
  icon?: IconName;
  uppercase?: boolean;
  /** Sets an id on the heading so a section can point aria-labelledby at it. */
  titleId?: string;
  className?: string;
}

export function SectionHeading({
  title,
  eyebrow,
  subtitle,
  align = "center",
  rule = false,
  flanked = false,
  icon,
  uppercase = false,
  titleId,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn(centered ? "text-center" : "text-left", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-(--accent) uppercase",
            centered && "justify-center",
          )}
        >
          <span className="h-px w-6 bg-(--accent)" />
          {eyebrow}
        </p>
      ) : null}

      <div className={cn("flex items-center gap-4", centered && "justify-center")}>
        {flanked ? <span className="hidden h-px w-10 bg-(--accent) sm:block" /> : null}
        <h2
          id={titleId}
          className={cn(
            "text-[clamp(1.5rem,4vw,2rem)] leading-tight font-bold",
            uppercase && "uppercase tracking-tight",
          )}
        >
          {icon ? <Icon name={icon} size={24} className="mr-2 inline text-(--accent)" /> : null}
          {title}
        </h2>
        {flanked ? <span className="hidden h-px w-10 bg-(--accent) sm:block" /> : null}
      </div>

      {rule ? <span className={cn("short-rule mt-3", centered && "mx-auto")} /> : null}

      {subtitle ? (
        /* prev: cn("mt-3 text-sm text-(--text)", centered && "mx-auto max-w-2xl") */
        <p className={cn("mt-3 text-base text-(--text)", centered && "mx-auto max-w-2xl")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
