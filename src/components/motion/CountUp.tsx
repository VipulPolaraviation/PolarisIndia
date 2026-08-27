"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "@/hooks";

/**
 * Splits a stat label into the bits around its number: "40,000+" becomes
 * prefix "", number 40000, suffix "+", grouped true.
 *
 * Matching on the raw digit run is not enough — indexOf("40000") never finds
 * "40,000", which is how an earlier version produced "40,00038,03600+".
 */
function parse(value: string) {
  const match = value.match(/^(\D*?)([\d][\d.,\s]*)(.*)$/);
  if (!match) return null;

  const [, prefix, numeric, suffix] = match;
  const digits = numeric.replace(/\D/g, "");
  if (!digits) return null;

  return {
    prefix,
    suffix,
    target: Number(digits),
    grouped: /[,\s]/.test(numeric),
  };
}

/** Counts a stat up to its value the first time it scrolls into view. */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const parsed = parse(value);
  const target = parsed?.target ?? 0;
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || reduced || target === 0) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo: quick off the mark, lands exactly on the target
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setShown(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, target, duration]);

  // Anything without a number in it (or with motion turned off) renders verbatim.
  if (!parsed || reduced) return <span ref={ref}>{value}</span>;

  const display = shown >= target ? target : shown;

  return (
    <span ref={ref}>
      {parsed.prefix}
      {parsed.grouped ? display.toLocaleString("en-IN") : display}
      {parsed.suffix}
    </span>
  );
}
