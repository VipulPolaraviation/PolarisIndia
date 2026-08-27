"use client";

import { Icon } from "@/components/ui/Icon";
import { useTheme } from "@/hooks";
import { cn } from "@/lib/utils";

/** Two-segment pill; the lit half marks the active theme. */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="inline-flex items-center gap-1 rounded-full border border-(--accent)/25 bg-(--card) p-1"
    >
      {(["light", "dark"] as const).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-pressed={theme === value}
          aria-label={`${value} theme`}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-full transition-colors",
            theme === value
              ? value === "light"
                ? "bg-(--accent) text-white"
                : "bg-navy-900 text-white"
              : "text-(--heading) hover:bg-(--tint)",
          )}
        >
          <Icon name={value === "light" ? "sun" : "moon"} size={16} />
        </button>
      ))}
    </div>
  );
}
