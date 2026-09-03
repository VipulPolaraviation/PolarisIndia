"use client";

import { useEffect } from "react";

/**
 * Scrolls to the URL's hash target once the page has actually settled.
 *
 * Client-side navigation to a same-page section can initially land at the top
 * page: the router scrolls to the anchor as it mounts, but the hero photo and
 * webfonts land a beat later and move the target down. Re-running the scroll
 * after fonts are ready fixes it. `scroll-margin-top` on each section keeps the
 * result clear of the sticky navbar.
 */
export function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    let cancelled = false;

    const settle = () => {
      if (cancelled) return;
      const target = document.getElementById(id);
      if (!target) return;
      // "instant": on a long page a deep link should arrive, not travel.
      target.scrollIntoView({ block: "start", behavior: "instant" });
    };

    const frame = requestAnimationFrame(settle);
    const fonts = document.fonts?.ready.then(settle).catch(() => {});
    void fonts;

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
