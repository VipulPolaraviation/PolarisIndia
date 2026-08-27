import type { ReactNode } from "react";
import { IconBadge, type IconName } from "@/components/ui";
import { cn } from "@/lib/utils";

/** Icon + label + value row used by every contact block. */
export function InfoRow({
  icon,
  label,
  children,
  tone = "solid",
  className,
}: {
  icon: IconName;
  label: string;
  children: ReactNode;
  tone?: "solid" | "tint";
  className?: string;
}) {
  return (
    <div className={cn("flex items-start gap-4", className)}>
      <IconBadge name={icon} tone={tone} />
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide text-(--accent)">{label}</p>
        <div className="mt-1 space-y-0.5 text-sm font-medium text-(--heading)">{children}</div>
      </div>
    </div>
  );
}
