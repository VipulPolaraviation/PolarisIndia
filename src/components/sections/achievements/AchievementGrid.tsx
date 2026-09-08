"use client";

import { useMemo, useState } from "react";
import { Stagger } from "@/components/motion";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types";
import { AchievementCard } from "./AchievementCard";

const ALL = "All";

/** Filterable project grid. Categories are derived from the content, not hard-coded. */
export function AchievementGrid({ items }: { items: Achievement[] }) {
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );
  const [active, setActive] = useState(ALL);

  const shown = active === ALL ? items : items.filter((item) => item.category === active);

  return (
    <div>
      {categories.length > 2 ? (
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active === category}
              onClick={() => setActive(category)}
              className={cn(
                // prev: "rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors",
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                active === category
                  ? "border-(--accent) bg-(--accent) text-white"
                  : "border-(--border) bg-(--card) text-(--heading) hover:border-(--accent)/40 hover:text-(--accent)",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      ) : null}

      <Stagger
        key={active}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        step={70}
      >
        {shown.map((item) => (
          <AchievementCard key={item.slug} item={item} />
        ))}
      </Stagger>
    </div>
  );
}
