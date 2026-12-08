"use client";

import { useEffect, useRef, useState } from "react";
import { CopilotMark } from "./CopilotMark";

/**
 * Hero mock-up: a picture of the Co-Pilot web app cycling through its five
 * authority libraries, typing one of the app's own example questions for each.
 *
 * The copy is lifted from the app's empty states (`rag/static/index.html`
 * `#empty` and `rag/static/assets/scopes.js` `renderAuthorityEmptyState`) —
 * keep it in step if those examples change.
 *
 * Three properties this has to keep, all of them load-bearing:
 *   - `prefers-reduced-motion` gets a static DGCA frame with its question
 *     already typed, not a slower animation;
 *   - the loop stops when the mock scrolls out of view or the tab is hidden,
 *     so a background tab is not running a typing timer forever;
 *   - `.cp-body` has a fixed height in globals.css, so text appearing never
 *     reflows the page (CLS).
 */

const DEFAULT_LEDE =
  "Research a requirement, explore a circular, or compare regulations—with document and page references.";

interface Library {
  id: string;
  name: string;
  region: string;
  /** The question typed out for this library. */
  ask: string;
  lede?: string;
  placeholder?: string;
  examples: [string, string][];
}

const LIBRARIES: Library[] = [
  {
    id: "dgca",
    name: "DGCA",
    region: "India",
    ask: "Which documents cover pilot licence renewal?",
    examples: [
      ["Explore a circular", "What does AIC 01/2026 cover?"],
      ["Find requirements", "Which documents cover pilot licence renewal?"],
      ["Compare regulations", "How do CAR Sections 7 and 8 differ?"],
    ],
  },
  {
    id: "icao",
    name: "ICAO",
    region: "Global",
    ask: "What is the scope of Annex 2?",
    examples: [
      ["Explore an Annex", "What is the scope of Annex 2?"],
      ["Study a topic", "Explain the rules for visual flight in the selected ICAO sources."],
      [
        "Interpret a provision",
        "What is the difference between an ICAO Standard and a Recommended Practice?",
      ],
    ],
  },
  {
    id: "faa",
    name: "FAA",
    region: "USA",
    ask: "Which ADs apply to the ATR 72-600?",
    lede: "Research a requirement, read a circular, or check the ADs, type certificates and STCs for an aircraft.",
    placeholder: "Ask about FAA rules, or name an aircraft to check its ADs…",
    examples: [
      ["Find a rule", "VFR weather minimums in Class G airspace at night (14 CFR 91.155)"],
      ["Check pilot qualifications", "What are the Part 135 pilot-in-command qualifications?"],
      ["Check airworthiness directives", "Which ADs apply to the ATR 72-600?"],
    ],
  },
  {
    id: "easa",
    name: "EASA",
    region: "EU",
    ask: "What limits does ORO.FTL.210 set?",
    examples: [
      ["Find a rule", "What limits does ORO.FTL.210 set?"],
      ["Explore aircrew requirements", "How is a type rating revalidated under FCL.740?"],
      ["Read certification standards", "What does CS 25.1309 require?"],
    ],
  },
  {
    id: "aai",
    name: "AAI",
    region: "India",
    ask: "What do the selected AAI documents cover?",
    examples: [
      ["Explore the library", "What do the selected AAI documents cover?"],
      ["Find requirements", "Which selected AAI documents cover flight planning?"],
      ["Understand a procedure", "Explain the flight planning procedures in the selected AAI sources."],
    ],
  },
];

export function CopilotDemo() {
  const windowRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [swapping, setSwapping] = useState(false);
  /** Null until the client has decided; avoids a hydration mismatch. */
  const [animate, setAnimate] = useState<boolean | null>(null);

  const library = LIBRARIES[index];

  // Decide once on the client whether to animate at all.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setAnimate(!query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Run only while on screen and the tab is visible.
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const el = windowRef.current;
    if (!el || animate !== true) return;

    let onScreen = true;
    const sync = () => setRunning(onScreen && !document.hidden);

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [animate]);

  // The typing loop. Re-entered for each library; every timer is cleared on
  // cleanup, so a pause or unmount cannot leave one firing.
  useEffect(() => {
    if (!running || animate !== true) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms);
      });

    const run = async () => {
      setSwapping(true);
      await wait(280);
      if (cancelled) return;

      setTyped("");
      setSwapping(false);
      await wait(650);
      if (cancelled) return;

      const question = LIBRARIES[index].ask;
      for (let chars = 1; chars <= question.length; chars += 1) {
        if (cancelled) return;
        setTyped(question.slice(0, chars));
        // Jittered so it reads as typing rather than a ticker.
        await wait(26 + Math.random() * 34);
      }
      if (cancelled) return;

      await wait(2300);
      if (cancelled) return;
      setIndex((current) => (current + 1) % LIBRARIES.length);
    };

    void run();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [running, index, animate]);

  // Static frame: DGCA with its question already in the composer. Also what the
  // server renders, so there is nothing to mismatch on hydration.
  const isStatic = animate !== true;
  const shown = isStatic ? LIBRARIES[0] : library;
  const shownTyped = isStatic ? LIBRARIES[0].ask : typed;

  return (
    <figure
      ref={windowRef}
      className="cp-window"
      role="img"
      aria-label="The Polaris Co-Pilot web app, showing each authority library and its example questions"
    >
      <div className="cp-chrome" aria-hidden="true">
        <span className="cp-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="cp-url">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          copilot.polarisaviation.in
        </span>
        <span className="cp-spacer" />
      </div>

      <div className="cp-body" aria-hidden="true">
        <aside className="cp-side">
          <div className="cp-brand">
            <CopilotMark />
            Co-Pilot
          </div>
          <div className="cp-new">New conversation</div>
          <p className="cp-label">Regulatory authority</p>
          <ul className="cp-auth">
            {LIBRARIES.map((item) => (
              <li key={item.id} className={item.id === shown.id ? "is-active" : undefined}>
                {item.name} <small>{item.region}</small>
              </li>
            ))}
          </ul>
          <p className="cp-label">Saved conversations</p>
          <span className="cp-skel" style={{ "--w": "84%" } as React.CSSProperties} />
          <span className="cp-skel" style={{ "--w": "62%" } as React.CSSProperties} />
          <span className="cp-skel" style={{ "--w": "74%" } as React.CSSProperties} />
        </aside>

        <div className="cp-main">
          {/* Shown instead of the sidebar below 640px. */}
          <div className="cp-tabs">
            {LIBRARIES.map((item) => (
              <span key={item.id} className={item.id === shown.id ? "is-active" : undefined}>
                {item.name}
              </span>
            ))}
          </div>

          <div className={swapping ? "cp-empty is-swapping" : "cp-empty"}>
            <div className="cp-ring">
              <CopilotMark />
            </div>
            <h3 className="cp-h">Ask the {shown.name} library</h3>
            <p className="cp-lede">{shown.lede ?? DEFAULT_LEDE}</p>
            <div className="cp-examples">
              {shown.examples.map(([label, question]) => (
                <div key={label} className="cp-ex">
                  <b>{label}</b>
                  <span>{question}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cp-composer">
            <span
              className="cp-typed"
              data-placeholder={shown.placeholder ?? `Ask about the ${shown.name} library…`}
            >
              {shownTyped}
            </span>
            <span className="cp-key">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <rect x="9" y="2" width="6" height="13" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8" />
              </svg>
            </span>
            <span className="cp-key cp-key--send">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4.5 12h15M13 5.5l6.5 6.5L13 18.5" />
              </svg>
            </span>
          </div>

          <p className="cp-hint">Enter to send · Shift+Enter for a new line</p>
        </div>
      </div>
    </figure>
  );
}
