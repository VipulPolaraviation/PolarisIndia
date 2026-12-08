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
  heading: "IT SOLUTIONS",
  intro:
    "A record of the work we have delivered — regulatory approvals secured, operations brought into compliance, and the systems we have built to keep them there.",
  hero: {
    // prev: /images/about/about_hero_aircraft.jpg — shared with the About Us
    // hero. Kept in step with heroImageSets.achievements[0].
    image: "/images/it-solutions/it_solution_hero_flightdeck.webp",
    imageAlt: "Modern glass flight deck with primary flight and navigation displays",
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
      title: "SAARTHI CREW",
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
      title: "ATLAS",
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
    /*
     * ------------------------------------------------------------------
     * THREE REPOSITORIES ADDED ON REQUEST — HELD BACK PENDING COPY
     *
     *   https://github.com/Polaris-Aviation/CO-ATC
     *   https://github.com/Polaris-Aviation/dgca-docs
     *   https://github.com/Polaris-Aviation/Nirdesh
     *
     * All three are PRIVATE: an anonymous GET on the GitHub API returns 404
     * for each, exactly like the four entries above. Nothing about what they
     * do could be read, so every entry below carries `pending: true` and an
     * empty summary — `publishedAchievements` filters those out, so the page
     * is unchanged until real copy lands.
     *
     * MATURITY — Nirdesh: its README describes the app as "a multi-screen
     * regulatory operations demo". The other entries on this page are delivered
     * systems (ATCO ERP was built for the Airports Authority of India). Listing
     * a demo flat alongside them invites a client question. Confirm its status,
     * or consider a "Prototype" year/label on the card.
     *
     * ATTRIBUTION — Co-ATC: the README supplied for it names
     * github.com/yegors/co-atc as the project home (clone URLs, releases page).
     * If Polaris-Aviation/CO-ATC is a fork rather than original work, this page
     * lists it beside systems Polaris built, which reads as authorship. Confirm
     * before publishing, and consider a "Contributed to" label if it is a fork.
     *
     * TO PUBLISH: fill `summary`, `category` and `tags`, then delete the
     * `pending: true` line. Do NOT set `href` while the repo is private — a
     * visitor clicking through lands on a GitHub 404. That is the same reason
     * the four entries above carry no `href`.
     * ------------------------------------------------------------------
     */
    {
      /*
       * Written from the repository README supplied on 2026-09-07.
       *
       * Deliberately left out, per the sourcing rules at the top of this file:
       * the Go/OpenLayers/SQLite stack, the OpenAI dependency, the local-only
       * security posture, the "AI-generated codebase" note, and every feature
       * the README marks incomplete (the alert system) or provisional. What is
       * described below is only what the system does and who it is for.
       *
       * SEE THE NOTE ABOVE ABOUT ATTRIBUTION before this goes in front of a
       * client — the README points at github.com/yegors/co-atc as the project
       * home.
       */
      slug: "co-atc",
      title: "Co-ATC",
      summary:
        "An airspace monitoring workbench for air traffic control. It plots live ADS-B traffic on an interactive chart with runway, navaid, airspace and weather overlays, tracks each aircraft through its flight phases, and listens to the VHF frequencies alongside it — transcribing controller and pilot exchanges, pulling out takeoff, landing and approach clearances, and raising proximity alerts. Simulated aircraft can be flown next to live traffic for training scenarios.",
      category: "Airspace Monitoring",
      tags: ["ADS-B Tracking", "ATC Transcription", "Clearance Extraction", "Proximity Alerts"],
      icon: "target",
      // href: "https://github.com/Polaris-Aviation/CO-ATC",  // private: 404 for visitors
    },
    {
      /*
       * Written from the repository README supplied on 2026-09-07.
       *
       * Title is the client-facing name requested ("Polaris CO-Pilot RAG
       * Application"), not the repository name; `slug` stays "dgca-docs" so the
       * entry still maps to Polaris-Aviation/dgca-docs.
       *
       * Left out, per the sourcing rules at the top of this file: the retrieval
       * stack, the model and inference configuration, deployment and OCR steps,
       * and the WhatsApp pairing mechanics.
       *
       * The closing sentence is kept deliberately — the README states plainly
       * that this is a Polaris project and NOT an official DGCA service. That
       * disclaimer belongs on the page too, not just in the repo.
       */
      slug: "dgca-docs",
      /*
       * Nov 2026: renamed from "Polaris Co-Pilot RAG Application" and widened
       * from DGCA-only to all five libraries, when the product page at
       * /it-solution/polaris-co-pilot was added. `href` + `tagline` together
       * switch AchievementCard to its linked variant, so the whole card opens
       * that page. `slug` still maps to Polaris-Aviation/dgca-docs.
       */
      title: "Polaris Co-Pilot",
      tagline: "The only Co-Pilot you’ll ever need.",
      summary:
        "A research assistant for aviation regulation. Ask in plain language and get answers from DGCA, ICAO, FAA, EASA and AAI publications, with every point cited to its document and page so it can be checked against the source. Aircraft AD and type-certificate lookups, saved conversations and an optional WhatsApp channel are built in. It is a Polaris project, not an official service of any authority.",
      category: "Regulatory Research",
      tags: ["CAR / AIC Corpus", "Versioned Archive", "Cited Answers", "WhatsApp Channel"],
      chips: ["DGCA", "ICAO", "FAA", "EASA", "AAI"],
      icon: "book-check",
      href: "/it-solution/polaris-co-pilot",
      exploreLabel: "Explore Co-Pilot",
    },
    {
      /*
       * Written from the repository README supplied on 2026-09-07, where the
       * project is called "RegCompliance". Kept as "Nirdesh" — the repository
       * name — since that is what it was asked to be listed as.
       *
       * Left out, per the sourcing rules at the top of this file: the React /
       * Vite stack, the dev-server OpenAI route, the corpus download and parse
       * commands, and the refactor notes.
       *
       * ALSO LEFT OUT DELIBERATELY: "BVN substitution". The README uses it as a
       * known internal term but never expands it, and a visitor will not know
       * it — described as substitution work on a requirement instead.
       *
       * SEE THE NOTE ABOVE about this one being described as a demo.
       */
      slug: "nirdesh",
      title: "Nirdesh",
      summary:
        "A regulatory operations workspace built around the DGCA Civil Aviation Requirements. It syncs the CAR library from the DGCA portal and parses each document into structured text, then puts that corpus behind oversight dashboards, a compliance matrix with an audit trail, and impact and Q&A screens for working through a change. A requirement can be opened as an editable working copy for substitution work and exported back out as a generated PDF.",
      category: "Compliance Workflow",
      tags: ["DGCA CAR Library", "Compliance Matrix", "Audit Trail", "Impact Analysis"],
      icon: "clipboard-check",
      // href: "https://github.com/Polaris-Aviation/Nirdesh",  // private: 404 for visitors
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
