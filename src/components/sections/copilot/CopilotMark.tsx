"use client";

import { useId } from "react";

/**
 * The Polaris Co-Pilot wing-and-star mark, from the app's own `rag/static`.
 *
 * Client component purely for `useId`: the mark appears four times on the
 * product page and each copy needs its own gradient id, or every instance
 * resolves `url(#...)` to the first one in the document and the halo vanishes
 * from the rest.
 *
 * `haloColor` lets the CTA band use a darker halo than the dark mock-ups.
 */
export function CopilotMark({
  className,
  haloColor = "rgba(198,226,255,.9)",
}: {
  className?: string;
  haloColor?: string;
}) {
  const gradientId = useId();

  return (
    <svg viewBox="3 8 86 54" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={gradientId}>
          <stop offset="0" stopColor={haloColor} />
          <stop offset="1" stopColor={haloColor.replace(/[\d.]+\)$/, "0)")} />
        </radialGradient>
      </defs>
      <g transform="translate(0,-217.62498)">
        <path
          fill="currentColor"
          d="m 4.3795576,275.68429 c 0,-0.0328 2.67536,-5.69876 5.9452304,-12.59093 l 5.94524,-12.53121 h 16.22077 c 9.27129,0 16.18421,-0.0353 16.13542,-0.0825 -0.0857,-0.0828 -35.45874,-12.47088 -35.49348,-12.43027 -0.0102,0.0119 1.02689,2.24883 2.30463,4.97095 1.27774,2.72211 2.32467,4.98111 2.32651,5.02 0.002,0.0389 -1.0883,0.0707 -2.42252,0.0707 h -2.42586 l -4.2730204,-8.96629 c -2.35017,-4.93146 -4.25967,-8.9803 -4.24334,-8.99743 0.021,-0.022 63.6962804,22.23412 64.9420104,22.69885 0.0937,0.035 0.0526,0.0833 -0.13477,0.15859 -0.14826,0.0596 -0.33021,0.13467 -0.40433,0.16688 -0.0741,0.0322 -0.17824,0.0685 -0.23135,0.0807 -0.0531,0.0122 -1.33393,0.45121 -2.84626,0.97563 l -2.74968,0.95349 h -21.98208 -21.98209 l -2.94814,6.24554 c -1.62147,3.43505 -2.93946,6.25566 -2.92887,6.26803 0.0106,0.0124 0.62285,-0.19069 1.36057,-0.45124 0.73771,-0.26055 7.25703,-2.52967 14.48737,-5.04249 l 13.14607,-4.56876 6.89049,0.007 6.89049,0.007 -1.57238,0.55819 c -0.86481,0.307 -1.63303,0.58588 -1.70715,0.61973 -0.0741,0.0339 -0.18418,0.0724 -0.24456,0.0857 -0.19133,0.0421 -5.09743,1.76144 -5.19137,1.8193 -0.0494,0.0304 -0.13925,0.0632 -0.19963,0.0728 -0.25038,0.0399 -5.11065,1.76473 -5.21384,1.85032 -0.0618,0.0512 -0.11231,0.0678 -0.11231,0.0369 0,-0.031 -1.16243,0.36051 -2.58319,0.86993 -1.42075,0.50943 -9.78017,3.44135 -18.57649,6.51538 -8.79632,3.07403 -16.0236404,5.60703 -16.0607004,5.62888 -0.0371,0.0219 -0.0674,0.0129 -0.0674,-0.02 z"
        />
      </g>
      <g transform="translate(69.39,35.26)">
        <circle r="17" fill={`url(#${gradientId})`} />
        <path fill="#fff" d="M 0 -15 L 2.1 -2.1 L 15 0 L 2.1 2.1 L 0 15 L -2.1 2.1 L -15 0 L -2.1 -2.1 Z" />
      </g>
    </svg>
  );
}
