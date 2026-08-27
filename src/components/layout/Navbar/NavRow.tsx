"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { NavLink } from "./NavLink";

/** Width of the fade at each end; keep in step with --nav-fade in globals.css. */
const FADE = 24;
/** How far one arrow press travels. */
const STEP = 260;

/**
 * Horizontally scrollable nav row, driveable in both directions.
 *
 * The row shrinks to its content and sits flush right while everything fits.
 * Once the items outgrow the space it becomes a scroller with three ways to
 * move it — arrow buttons at either end, a vertical wheel or trackpad gesture
 * over the row, and native drag/swipe — plus a fade on whichever side still
 * has items off-screen.
 *
 * The active item is centred by setting `scrollLeft` directly: `scrollIntoView`
 * can drag the whole document under a sticky header, and `html` carries
 * `scroll-behavior: smooth`, which makes that very visible.
 */
export function NavRow({ className }: { className?: string }) {
  const pathname = usePathname();
  const scroller = useRef<HTMLDivElement>(null);
  const settled = useRef(false);
  const [edges, setEdges] = useState({ start: false, end: false });

  const syncEdges = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({
      start: max > 1 && el.scrollLeft > 1,
      end: max > 1 && el.scrollLeft < max - 1,
    });
  }, []);

  const nudge = useCallback((direction: -1 | 1) => {
    scroller.current?.scrollBy({ left: direction * STEP, behavior: "smooth" });
  }, []);

  // Keep the fades and arrows honest as the row scrolls or the layout changes.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const frame = requestAnimationFrame(syncEdges);
    el.addEventListener("scroll", syncEdges, { passive: true });
    // Webfonts change every label's width, so re-measure once they land.
    document.fonts?.ready.then(syncEdges).catch(() => {});

    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(syncEdges);
    observer?.observe(el);
    if (el.firstElementChild) observer?.observe(el.firstElementChild);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", syncEdges);
      observer?.disconnect();
    };
  }, [syncEdges]);

  // Turn a vertical wheel into horizontal travel, but only while the row can
  // still move that way — otherwise the page would stop scrolling over the nav.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const max = el.scrollWidth - el.clientWidth;
      if (max <= 1) return;

      const heading = Math.sign(event.deltaY);
      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft >= max - 1;
      if ((heading < 0 && atStart) || (heading > 0 && atEnd)) return;

      event.preventDefault();
      el.scrollBy({ left: event.deltaY });
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // Bring the current item into view on navigation, without moving the page.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const active = el.querySelector<HTMLElement>('[data-active="true"]');
    if (!active) return;

    const max = el.scrollWidth - el.clientWidth;
    if (max <= 1) return;

    const visibleFrom = el.scrollLeft + FADE;
    const visibleTo = el.scrollLeft + el.clientWidth - FADE;
    const fullyVisible =
      active.offsetLeft >= visibleFrom && active.offsetLeft + active.offsetWidth <= visibleTo;

    if (!fullyVisible) {
      const centred = Math.min(
        Math.max(0, active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2),
        max,
      );

      // First paint jumps; later navigations glide.
      if (settled.current) {
        el.scrollTo({ left: centred, behavior: "smooth" });
      } else {
        el.scrollLeft = centred;
        settled.current = true;
      }
    }

    syncEdges();
  }, [pathname, syncEdges]);

  const scrollable = edges.start || edges.end;

  return (
    <div className={cn("items-center justify-end gap-1", className)}>
      <ArrowButton
        direction="left"
        show={scrollable}
        disabled={!edges.start}
        onClick={() => nudge(-1)}
      />

      <div
        ref={scroller}
        data-fade-start={edges.start ? "true" : undefined}
        data-fade-end={edges.end ? "true" : undefined}
        className={cn(
          "nav-rail relative flex w-fit max-w-full items-center gap-2 overflow-x-auto py-1 xl:gap-3",
          // Hidden scrollbar; keyboard focus still lands clear of the fades.
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "[scroll-padding-inline:1.5rem]",
        )}
      >
        {mainNav.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </div>

      <ArrowButton
        direction="right"
        show={scrollable}
        disabled={!edges.end}
        onClick={() => nudge(1)}
      />
    </div>
  );
}

/** Only mounted while the row actually overflows, so it never adds idle chrome. */
function ArrowButton({
  direction,
  show,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  show: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  if (!show) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      tabIndex={-1}
      aria-hidden
      className={cn(
        "hidden size-8 shrink-0 items-center justify-center rounded-full border border-(--border) bg-(--card) text-(--heading) lg:flex",
        "transition-[color,background-color,border-color,opacity] duration-200",
        disabled
          ? "cursor-default opacity-0"
          : "hover:border-(--accent)/40 hover:bg-(--nav-hover-bg) hover:text-(--accent)",
      )}
    >
      <Icon name={direction === "left" ? "chevron-left" : "chevron-right"} size={16} />
    </button>
  );
}
