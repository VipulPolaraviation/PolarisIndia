"use client";

import { Icon } from "@/components/ui/Icon";
import { useTheme } from "@/hooks";
import { cn } from "@/lib/utils";

/**
 * One button that flips the theme.
 *
 * Both glyphs are rendered and crossfaded rather than swapped, so the icon
 * animates with the rest of the site instead of popping — and so the button's
 * width never changes. The label names the action, not the state, because that
 * is what a screen reader user needs before pressing it.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const next = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "group/theme relative inline-flex size-10 shrink-0 items-center justify-center rounded-full",
        "border border-(--border) bg-(--card) text-(--heading)",
        "transition-[color,background-color,border-color] duration-200",
        "hover:border-(--accent)/40 hover:bg-(--nav-hover-bg) hover:text-(--accent)",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)",
      )}
    >
      <Icon
        name="sun"
        size={17}
        className={cn(
          "absolute transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isDark ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
      />
      <Icon
        name="moon"
        size={17}
        className={cn(
          "absolute transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0",
        )}
      />
    </button>
  );
}
