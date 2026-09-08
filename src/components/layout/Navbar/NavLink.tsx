"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

/**
 * Nav item. Idle it is plain type; hovered it gains a quiet pill and the accent
 * rule wipes out from the centre; active it keeps a tinted chip and the rule.
 *
 * The active chip uses --nav-active-bg rather than --tint: accent text on
 * --tint measures only 4.00:1 in the dark theme, which fails AA at this size.
 */
export function NavLink({
  item,
  onNavigate,
  variant = "chip",
}: {
  item: NavItem;
  onNavigate?: () => void;
  /** "chip" is the desktop row; "row" is the stacked mobile sheet. */
  variant?: "chip" | "row";
}) {
  const pathname = usePathname();
  const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

  if (variant === "row") {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
          isActive
            ? "bg-(--nav-active-bg) text-(--accent)"
            : "text-(--heading) hover:bg-(--nav-hover-bg) hover:text-(--accent)",
        )}
      >
        <Icon
          name={item.icon}
          size={16}
          className={isActive ? "text-(--accent)" : "text-(--text-muted)"}
        />
        {item.label}
      </Link>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      data-active={isActive ? "true" : undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        // prev: "... px-4 py-2.5 text-[13px] font-medium whitespace-nowrap"
        "group/nav relative shrink-0 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap",
        "transition-[color,background-color] duration-200",
        // Inset ring: an outside focus ring would be clipped by the scroller.
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent)",
        isActive
          ? "bg-(--nav-active-bg) text-(--accent)"
          : "text-(--heading) hover:bg-(--nav-hover-bg) hover:text-(--accent)",
      )}
    >
      {item.label}
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-4 bottom-1.5 h-0.5 origin-center rounded-full bg-(--accent)",
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isActive ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100",
        )}
      />
    </Link>
  );
}
