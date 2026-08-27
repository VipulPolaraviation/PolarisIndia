"use client";

import { useEffect, useRef, useState } from "react";

interface Options {
  /** Fraction of the element that must be visible. */
  threshold?: number;
  /** Shrinks the viewport so elements animate slightly before the edge. */
  rootMargin?: string;
  /** Keep the visible state after the first intersection. */
  once?: boolean;
}

/**
 * Returns a ref to attach and whether it has entered the viewport.
 * State is only ever set from the observer callback, never synchronously in an
 * effect, which keeps react-hooks/set-state-in-effect happy.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
  once = true,
}: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No observer (old browser, jsdom): show the content rather than hide it.
    // Deferred to a frame so state is never set synchronously inside the effect.
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
