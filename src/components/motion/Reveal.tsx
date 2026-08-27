"use client";

import type { ElementType, ReactNode } from "react";
import { useInView, useReducedMotion } from "@/hooks";
import { cn } from "@/lib/utils";

export type RevealEffect = "up" | "down" | "left" | "right" | "fade" | "scale";

const hidden: Record<RevealEffect, string> = {
  up: "translate-y-6",
  down: "-translate-y-6",
  left: "translate-x-8",
  right: "-translate-x-8",
  fade: "",
  scale: "scale-[0.97]",
};

/**
 * Fades a block in the first time it scrolls into view.
 * Server-rendered markup is always present — only opacity/transform change —
 * so this costs nothing for SEO and degrades to "visible" without JS.
 */
export function Reveal({
  children,
  effect = "up",
  delay = 0,
  duration = 700,
  className,
  as: Tag = "div",
  amount = 0.15,
}: {
  children: ReactNode;
  effect?: RevealEffect;
  /** Milliseconds. */
  delay?: number;
  duration?: number;
  className?: string;
  as?: ElementType;
  amount?: number;
}) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: amount });
  const shown = inView || reduced;

  return (
    <Tag
      ref={ref}
      data-reveal={shown ? "shown" : "pending"}
      style={
        reduced
          ? undefined
          : { transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }
      }
      className={cn(
        "motion-safe:transition-[opacity,transform] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
        shown ? "opacity-100 translate-x-0 translate-y-0 scale-100" : cn("opacity-0", hidden[effect]),
        className,
      )}
    >
      {children}
    </Tag>
  );
}
