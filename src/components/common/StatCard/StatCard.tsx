import { Card, IconBadge } from "@/components/ui";
import { CountUp } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Stat } from "@/types";

export function StatCard({
  stat,
  align = "center",
  className,
}: {
  stat: Stat;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <Card
      className={cn(
        "flex h-full gap-4 p-5 sm:p-6",
        centered ? "flex-col items-center text-center" : "flex-row items-center",
        className,
      )}
    >
      <IconBadge name={stat.icon} size="lg" />
      <div>
        <p className="text-[clamp(1.75rem,3vw,2.25rem)] leading-none font-bold text-(--heading)">
          <CountUp value={stat.value} />
        </p>
        {/* prev: className="mt-1 max-w-40 text-[13px] leading-snug text-(--text)" */}
        <p className="mt-1 max-w-40 text-sm leading-snug text-(--text)">{stat.label}</p>
      </div>
    </Card>
  );
}
