"use client";

import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A panel the visitor can drag around with the mouse.
 *
 * Used for the highlights card that floats over the Scheduled Operators hero,
 * which sits top-right by default so it never covers the aircraft. Dragging is
 * an enhancement: with JavaScript off, or below the breakpoint where the card
 * is absolutely positioned, it is simply a card in its normal place.
 *
 * Dragging is enabled ONLY where the card is positioned absolutely (lg and up).
 * Below that it sits in normal document flow under the copy, where moving it
 * would detach it from the layout and leave a hole.
 *
 * Keyboard users get the same ability through the arrow keys, so the behaviour
 * is not mouse-only. Movement is clamped to the hero so the card cannot be
 * dragged out of sight and lost.
 */

/** Gap kept between the card and the edges of the hero it lives in. */
const EDGE_PADDING = 16;
/** Pixels moved per arrow-key press. */
const KEY_STEP = 24;

interface Offset {
  x: number;
  y: number;
}

export function DraggableCard({
  children,
  className,
  as: Tag = "div",
  label = "Drag to move this panel",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
  label?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const origin = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);

  /** Keeps the card inside its hero. offsetLeft/Top are layout values, so they
   *  are unaffected by the transform we apply — the bounds stay stable mid-drag. */
  const clamp = useCallback(({ x, y }: Offset): Offset => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!el || !parent) return { x, y };
    const minX = -(el.offsetLeft - EDGE_PADDING);
    const maxX = parent.clientWidth - el.offsetLeft - el.offsetWidth - EDGE_PADDING;
    const minY = -(el.offsetTop - EDGE_PADDING);
    const maxY = parent.clientHeight - el.offsetTop - el.offsetHeight - EDGE_PADDING;
    return {
      x: Math.min(Math.max(x, Math.min(minX, 0)), Math.max(maxX, 0)),
      y: Math.min(Math.max(y, Math.min(minY, 0)), Math.max(maxY, 0)),
    };
  }, []);

  const isDraggableWidth = () =>
    typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

  return (
    <Tag
      ref={ref as never}
      style={
        {
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          touchAction: "none",
        } as CSSProperties
      }
      className={cn("lg:cursor-grab", dragging && "lg:cursor-grabbing select-none", className)}
      /* A pointer handler covers mouse, pen and touch in one path. Touch is
         harmless here because the card is only absolute at lg and up. */
      onPointerDown={(event) => {
        if (!isDraggableWidth() || event.button !== 0) return;
        // Let people select the copy and use links inside the card.
        const target = event.target as HTMLElement;
        if (target.closest("a,button,input,textarea,select")) return;
        event.preventDefault();
        // Capture keeps the drag alive if the pointer leaves the card. It can
        // throw for a pointer id the element never saw, so it must not be fatal.
        try {
          (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
        } catch {
          /* no capture available — the move handler still tracks the pointer */
        }
        origin.current = {
          pointerX: event.clientX,
          pointerY: event.clientY,
          x: offset.x,
          y: offset.y,
        };
        setDragging(true);
      }}
      onPointerMove={(event) => {
        // Guard on the ref, not the `dragging` state. State updates are
        // asynchronous, so the first pointermove after pointerdown can arrive
        // while `dragging` is still false and the drag would be dropped.
        // origin.current is assigned synchronously in pointerdown.
        const start = origin.current;
        if (!start) return;
        setOffset(
          clamp({
            x: start.x + (event.clientX - start.pointerX),
            y: start.y + (event.clientY - start.pointerY),
          }),
        );
      }}
      onPointerUp={(event) => {
        origin.current = null;
        setDragging(false);
        const el = event.currentTarget as HTMLElement;
        try {
          if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
        } catch {
          /* nothing to release */
        }
      }}
      onPointerCancel={() => {
        origin.current = null;
        setDragging(false);
      }}
      onKeyDown={(event) => {
        if (!isDraggableWidth()) return;
        const step: Record<string, Offset> = {
          ArrowLeft: { x: -KEY_STEP, y: 0 },
          ArrowRight: { x: KEY_STEP, y: 0 },
          ArrowUp: { x: 0, y: -KEY_STEP },
          ArrowDown: { x: 0, y: KEY_STEP },
        };
        const delta = step[event.key];
        if (!delta) {
          // Home returns it to where it started, so a stray drag is recoverable.
          if (event.key === "Home") {
            event.preventDefault();
            setOffset({ x: 0, y: 0 });
          }
          return;
        }
        event.preventDefault();
        setOffset((current) => clamp({ x: current.x + delta.x, y: current.y + delta.y }));
      }}
      tabIndex={0}
      aria-label={label}
      title={label}
    >
      {children}
    </Tag>
  );
}
