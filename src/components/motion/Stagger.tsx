"use client";

import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, type RevealEffect } from "./Reveal";

/**
 * Reveals each child in turn. Used for the card grids, where the whole row
 * entering at once reads as a flash rather than as movement.
 */
export function Stagger({
  children,
  className,
  effect = "up",
  step = 90,
  initialDelay = 0,
  duration = 650,
  childClassName,
}: {
  children: ReactNode;
  className?: string;
  effect?: RevealEffect;
  /** Delay added per child, in milliseconds. */
  step?: number;
  initialDelay?: number;
  duration?: number;
  childClassName?: string;
}) {
  return (
    <div className={cn(className)}>
      {Children.map(Children.toArray(children), (child, index) => (
        <Reveal
          effect={effect}
          delay={initialDelay + index * step}
          duration={duration}
          className={cn("h-full", childClassName)}
        >
          {child}
        </Reveal>
      ))}
    </div>
  );
}
