import type { Achievement, Feature, ServiceClosing, Stat } from "@/types";

/**
 * PROJECT LIST — SOURCING NOTE
 *
 * Four repositories were supplied: saarthi-crew, ATCO_ERP, Atlas and rtr, all
 * under github.com/Polaris-Aviation. All four are PRIVATE — the organisation
 * publishes nothing, and every anonymous route returns 404 — so each summary
 * below was written from the repository's own README, read with the client's
 * explicit authorisation on 2026-08-26. The working copies were deleted
 * afterwards.
 *
 * Deliberately kept out of these cards: technology stacks, architecture,
 * repository metrics, contributor names, internal milestones, and anything the
 * READMEs mark as not yet shipped. Each entry is purpose only — what the system
 * is and who it serves.
 *
 * No entry carries an `href`: the repositories are private, so a visitor
 * clicking through would land on a GitHub 404.
 */
export const achievementsContent = {
  heading: "Our Achievements",
  intro:
    "A record of the work we have delivered — regulatory approvals secured, operations brought into compliance, and the systems we have built to keep them there.",
  hero: {
    image: "/images/about/about_hero_aircraft.png",
    imageAlt: "Airliner lined up on the runway with the control tower behind",
  },
  stats: [
    { value: "80+", label: "years of collective aviation experience", icon: "clock" },
    { value: "40,000+", label: "hours of flight experience", icon: "plane" },
    { value: "5+", label: "seasoned aviation professionals", icon: "users" },
  ] satisfies Stat[],
  approach: {
    title: "How we deliver",
    subtitle:
      "Every engagement runs the same way, whether it is a single approval or a full operations set-up.",
    steps: [
      {
        title: "Scope & Gap Analysis",
        description:
          "We map the requirement against the current state and agree exactly what has to change.",
        icon: "clipboard-check",
      },
      {
        title: "Documentation",
        description:
          "Manuals, submissions and evidence packs prepared to the standard the regulator expects.",
        icon: "document",
      },
      {
        title: "Approval & Audit",
        description:
          "We carry the DGCA liaison through to sign-off and stand with you through the audit.",
        icon: "shield-check",
      },
      {
        title: "Ongoing Compliance",
        description:
          "Continuing airworthiness, safety management and renewals kept current after go-live.",
        icon: "wrench",
      },
    ] satisfies Feature[],
  },
  items: [
    {
      slug: "saarthi-crew",
      title: "SAARTHI Crew",
      summary:
        "An in-house crew rostering platform for flight operations. It turns a published flight schedule into legal duty pairings, assigns qualified crew to each one, and checks every assignment against DGCA flight duty time limitations, licence currency and type-rating requirements — then re-checks legality against what was actually flown and rebuilds the roster when operations are disrupted.",
      category: "Crew Management",
      tags: ["Crew Rostering", "DGCA FDTL", "Optimisation", "Roster Recovery"],
      icon: "users",
    },
    {
      slug: "atco-erp",
      title: "ATCO ERP",
      summary:
        "An integrated resource management system for air traffic control, built for the Airports Authority of India. It covers controller duty rostering, watch duty time limit compliance, training and assessment records, licensing, NOTAM briefing and shift notifications — validating each roster against the duty limits before it is published.",
      category: "Enterprise Systems",
      tags: ["ATC Rostering", "Duty Time Limits", "Licensing", "Training Records"],
      icon: "building",
    },
    {
      slug: "atlas",
      title: "Atlas",
      summary:
        "A radiotelephony trainer for air traffic controllers. The trainee works the position and speaks live ICAO phraseology; Atlas assesses each transmission, moves the aircraft on a radar display with electronic flight strips, and voices the pilot read-back — so controllers can rehearse real traffic scenarios without a live frequency.",
      category: "Training Simulation",
      tags: ["ATC Training", "ICAO Phraseology", "Speech Assessment", "Radar Simulation"],
      icon: "headset",
    },
    {
      slug: "rtr",
      title: "RTR Testing & Training Suite",
      summary:
        "Examination and training software for the RTR(A) radio telephony licence. It combines a radio telephony simulator, voice quality analysis and scored practice against reference calls with an airfield display, ATS route reference and an examination management dashboard for candidate results.",
      category: "Training & Licensing",
      tags: ["RTR(A)", "Radio Telephony", "Voice Assessment", "Examination MIS"],
      icon: "graduation-cap",
    },
  ] satisfies Achievement[] as Achievement[],
  closing: {
    title: ["Want work like this for your operation?"],
    body: "Tell us what you are trying to get approved and we will map the path to it.",
    ctaLabel: "Contact Us",
    icon: "phone-call",
  } satisfies ServiceClosing as ServiceClosing,
} as const;

/** Everything publishable: pending entries are withheld from the page. */
export const publishedAchievements = achievementsContent.items.filter(
  (item) => !item.pending && item.summary.trim().length > 0,
);
