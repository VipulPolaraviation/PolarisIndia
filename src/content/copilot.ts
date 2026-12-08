import type { IconName } from "@/components/ui/Icon/registry";
import { ROUTES } from "@/lib/constants";

/**
 * Copy for the Polaris Co-Pilot product page (/it-solution/polaris-co-pilot).
 *
 * Source of truth is `prototype/polaris-co-pilot.html` from the 28 Nov 2026
 * handoff package; the wording here is that file's, unchanged.
 *
 * ── CLAIMS THE HANDOFF ASKS TO BE CONFIRMED BEFORE/AFTER PUBLISHING ──────────
 * These describe production state that could not be checked from the package.
 * If any is wrong, edit it HERE and the page follows:
 *   - all five libraries live (DGCA, ICAO, FAA, EASA, AAI)
 *   - "Checked nightly; ICAO weekly" — depends on the sync timers being enabled
 *     (facts strip, the "Checked every night" card, and the FAQ all repeat it)
 *   - EASA ADs / SIBs / type-certificate data sheets being deployed
 *   - FAA aircraft lookup (ADs, TCDS, STCs)
 *   - "Language models run on Polaris servers" — incl. the speech endpoint
 *   - the privacy wording on traces and feedback storage
 *   - "Access is currently by invitation."
 *
 * Deliberate omissions, per the handoff: no document counts (they change
 * daily), and no authority logos or emblems — the DGCA State Emblem is
 * restricted by the State Emblem of India (Prohibition of Improper Use) Act,
 * 2005, and the other agencies' marks are not licensed to Polaris. Text labels
 * are used on purpose.
 */

const SIGN_IN_URL = "https://copilot.polarisaviation.in/";
const DEMO_URL = `${ROUTES.contact}?topic=polaris-co-pilot`;

export interface CopilotFact {
  title: string;
  body: string;
  icon: IconName;
}

export interface CopilotLibrary {
  code: string;
  region: string;
  title: string;
  body: string;
  notes: { label: string; icon: IconName }[];
}

export interface CopilotStep {
  title: string;
  body: string;
  icon: IconName;
}

export interface CopilotCallout {
  title: string;
  body: string;
  /** Only the last callout carries the example status labels. */
  labels?: string[];
}

export interface CopilotCard {
  title: string;
  body: string;
  icon: IconName;
}

export interface CopilotFaq {
  question: string;
  answer: string;
}

export const copilotContent = {
  links: { demo: DEMO_URL, signIn: SIGN_IN_URL, allSolutions: ROUTES.achievements },

  hero: {
    eyebrow: "Regulatory research",
    name: "Polaris Co-Pilot",
    /** Split so "Co-Pilot" can take the accent colour and stay unbroken. */
    title: { before: "The only ", accent: "Co-Pilot", after: " you’ll ever need." },
    intro:
      "Ask a regulatory question in plain language. Co-Pilot answers from the DGCA, ICAO, FAA, EASA and AAI publications you choose, and cites the document and page behind every point — so you can check the source before you rely on it.",
    demoLabel: "Request a demo",
    signInLabel: "Sign in to Co-Pilot",
    access: "Access is currently by invitation.",
    chipsLabel: "Answers from",
    chips: ["DGCA", "ICAO", "FAA", "EASA", "AAI"],
    proof: [
      { icon: "quote" as IconName, lines: ["Cited to the", "document and page"] },
      { icon: "shield-check" as IconName, lines: ["Citations, numbers and", "status checked"] },
    ],
  },

  facts: [
    {
      title: "Five libraries",
      body: "DGCA, ICAO, FAA, EASA and AAI, each searched on its own.",
      icon: "library-big",
    },
    {
      title: "Cited to the page",
      body: "Every point names its document, and its page where the source is a PDF.",
      icon: "quote",
    },
    {
      title: "Checked nightly",
      body: "New and amended publications are picked up every night; ICAO weekly.",
      icon: "refresh-cw",
    },
    {
      title: "History kept",
      body: "Superseded DGCA issues stay archived and browsable.",
      icon: "history",
    },
  ] satisfies CopilotFact[],

  libraries: {
    title: "Five libraries, one assistant",
    subtitle:
      "Each authority is a separate library with its own index. Choose one and Co-Pilot searches and cites only that library, so a DGCA requirement never turns up in an FAA answer.",
    items: [
      {
        code: "DGCA",
        region: "India",
        title: "Directorate General of Civil Aviation",
        body: "Civil Aviation Requirements, Aeronautical Information Circulars, circulars, manuals and procedures, the Aircraft Rules 1937 and statutory notifications, with every superseded version archived. Includes a curated NSOP selection.",
        notes: [
          { label: "Synced daily", icon: "refresh-cw" },
          { label: "Version history", icon: "history" },
        ],
      },
      {
        code: "ICAO",
        region: "International",
        title: "International Civil Aviation Organization",
        body: "The Chicago Convention, Annexes, PANS and manuals. Co-Pilot keeps Standards, Recommended Practices, procedures and guidance apart, so guidance is not presented as a requirement.",
        notes: [
          { label: "Checked weekly", icon: "refresh-cw" },
          { label: "SARPs kept distinct", icon: "scale" },
        ],
      },
      {
        code: "FAA",
        region: "United States",
        title: "Federal Aviation Administration",
        body: "Title 14 CFR from the eCFR, plus Advisory Circulars, Order 8900.1, SAFOs, InFOs, TSOs, legal interpretations and MMELs. Name an aircraft to check its ADs, type certificate data sheets and STCs.",
        notes: [
          { label: "Synced daily", icon: "refresh-cw" },
          { label: "AD · TCDS · STC lookup", icon: "scan-search" },
        ],
      },
      {
        code: "EASA",
        region: "European Union",
        title: "European Union Aviation Safety Agency",
        body: "Easy Access Rules built from EASA’s official XML, plus PDF-only publications. Amendments EASA has not yet consolidated are flagged, alongside conflict-zone bulletins, ADs, SIBs and type-certificate data sheets.",
        notes: [
          { label: "Synced daily", icon: "refresh-cw" },
          { label: "Amendment watch", icon: "bell-ring" },
        ],
      },
      {
        code: "AAI",
        region: "India",
        title: "Airports Authority of India",
        body: "Public AAI documents: AIS publications, ATM circulars, the Manual of Air Traffic Services, CNS and airspace-management documents, C-ATFM procedures and contingency plans.",
        notes: [
          { label: "Synced daily", icon: "refresh-cw" },
          { label: "ATM · AIS · CNS", icon: "radio-tower" },
        ],
      },
    ] satisfies CopilotLibrary[],
    sync: {
      title: "Checked every night",
      body: "Scheduled syncs collect new and amended publications from each official source, re-index what changed and validate the library before it goes live. Answers label sources that are superseded, in draft or not yet in force.",
      linkLabel: "How Co-Pilot answers",
      icon: "calendar-clock" as IconName,
    },
  },

  how: {
    title: "From question to cited answer",
    subtitle:
      "Co-Pilot finds the governing text first and writes second, then checks its own answer against the sources.",
    steps: [
      {
        title: "Choose the library",
        body: "Pick an authority, then narrow it to a document type, a single document or a curated set. Co-Pilot searches only that selection, and an empty selection never widens to the whole library.",
        icon: "library-big",
      },
      {
        title: "Ask in plain language",
        body: "Type or speak the question the way you would put it to a colleague. Follow-up questions keep the thread of the conversation.",
        icon: "message-square-text",
      },
      {
        title: "Find the governing text",
        body: "Meaning-based and exact-wording search run side by side, and a reranker keeps the strongest passages. Each passage carries its headings, so a fee of “two lakh rupees” stays tied to the rule it belongs to.",
        icon: "text-search",
      },
      {
        title: "Answer, then check",
        body: "The answer is written from those passages. A verification pass then checks each citation, number and document status, and flags anything it could not confirm.",
        icon: "shield-check",
      },
    ] satisfies CopilotStep[],
  },

  answer: {
    title: "An answer you can check",
    subtitle:
      "Every Co-Pilot answer shows its working: what was searched, where each point came from, and what to double-check.",
    callouts: [
      {
        title: "Scoped to one library",
        body: "The scope line shows exactly what was searched — here, EASA’s Easy Access Rules for Air Operations.",
      },
      {
        title: "A citation on every point",
        body: "Numbered references tie each statement to the passage it was written from.",
      },
      {
        title: "The source, one click away",
        body: "Open the passage, the PDF at the cited page or the authentic text, and read the wording yourself.",
      },
      {
        title: "Warnings when it matters",
        body: "Sources that are no longer, or not yet, in force are labelled, and an answer that fails a check tells you to verify it.",
        labels: [
          "Historical / superseded",
          "Draft · not in force",
          "Not yet effective",
          "Some details need verification",
        ],
      },
    ] satisfies CopilotCallout[],
  },

  features: {
    title: "Built for compliance work",
    items: [
      {
        title: "Aircraft lookups",
        body: "Name an aircraft to see the FAA airworthiness directives, type certificate data sheets and STCs on record, or ask about EASA ADs, SIBs and type certificates.",
        icon: "scan-search",
      },
      {
        title: "Every version on file",
        body: "Superseded DGCA issues stay archived and browsable, so you can see what applied before the current revision.",
        icon: "history",
      },
      {
        title: "Precise scoping",
        body: "Search a whole authority, one document type, a single document or a curated set such as NSOP, and see exactly what each answer drew on.",
        icon: "list-filter",
      },
      {
        title: "Library browser",
        body: "Browse each library as a document tree, search by title and open any source PDF in a click.",
        icon: "folder-tree",
      },
      {
        title: "Saved conversations",
        body: "Conversations, answer versions and drafts are saved in your browser, ready to pick up where you left off.",
        icon: "bookmark",
      },
      {
        title: "Co-Pilot on WhatsApp",
        body: "Approved numbers can ask by text or voice note and get the same cited answers, with the source PDFs attached.",
        icon: "chat",
      },
    ] satisfies CopilotCard[],
  },

  teams: {
    title: "Who it’s for",
    subtitle:
      "Anyone who has to find the requirement, quote it accurately and show where it came from.",
    items: [
      {
        title: "Scheduled operators",
        body: "Check CARs, circulars and AICs across flight operations, crew licensing and airworthiness before an audit or a change.",
        icon: "plane",
      },
      {
        title: "NSOP operators",
        body: "Work from a curated NSOP selection instead of searching the whole DGCA library.",
        icon: "plane-takeoff",
      },
      {
        title: "Freighter operations",
        body: "Research cargo-operations requirements across DGCA, ICAO and FAA sources, each point cited for your manuals.",
        icon: "box",
      },
      {
        title: "ATOs and GTOs",
        body: "Answer licensing and training questions with the CAR, ICAO or EASA Part-FCL text in front of you.",
        icon: "graduation-cap",
      },
      {
        title: "Maintenance and airworthiness",
        body: "Check ADs, type certificate data sheets and STCs for an aircraft alongside the rules that govern them.",
        icon: "wrench",
      },
      {
        title: "Quality managers and consultants",
        body: "Trace a requirement to its source page before it goes into a manual, a gap analysis or a reply to the regulator.",
        icon: "clipboard-check",
      },
    ] satisfies CopilotCard[],
  },

  trust: {
    title: "Accuracy and privacy by design",
    items: [
      {
        title: "Grounded in the library",
        body: "Answers are written from passages retrieved from the library you selected, not from the open web.",
        icon: "book-check",
      },
      {
        title: "Checked after writing",
        body: "A verification pass compares the answer with its sources — citations, numbers and document status — and warns you when something does not line up.",
        icon: "badge-check",
      },
      {
        title: "Private by default",
        body: "Saved conversations live in your own browser. Diagnostic traces keep hashes instead of question or answer text, and the language models run on Polaris servers.",
        icon: "lock",
      },
    ] satisfies CopilotCard[],
    /** The handoff requires this disclaimer to stay on the page. */
    disclaimer: {
      lead: "A research aid, not an official source.",
      body: " Polaris Co-Pilot is built and run by Polaris Aviation. It is not an official service of, or endorsed by, DGCA, ICAO, FAA, EASA or AAI, and its answers are not legal advice. Always confirm requirements against the official publication before acting on them.",
    },
  },

  faq: {
    title: "Questions, answered",
    items: [
      {
        question: "Is Co-Pilot an official DGCA tool?",
        answer:
          "No. Co-Pilot is built and run by Polaris Aviation. It works from documents published by DGCA, ICAO, FAA, EASA and AAI, and every answer links back to them so you can confirm the official wording.",
      },
      {
        question: "How current are the libraries?",
        answer:
          "Scheduled syncs check the DGCA, FAA, EASA and AAI sources every night and ICAO every week. Each update is validated before it goes live, and sources that are superseded, in draft or not yet effective are labelled in the answer.",
      },
      {
        question: "Can Co-Pilot get an answer wrong?",
        answer:
          "It can, which is why it shows its sources. Each point carries a citation you can open, and when the verification pass cannot confirm a citation, number or document status, the answer tells you to check the cited sources before relying on it.",
      },
      {
        question: "Where are my conversations stored?",
        answer:
          "Saved conversations live in your browser, on your device. The server holds recent context in memory so follow-up questions make sense, its diagnostic traces keep hashes instead of question or answer text, and a question and its answer are stored only if you send feedback on them. The language models run on Polaris servers.",
      },
      {
        question: "Can my team use it on WhatsApp?",
        answer:
          "Yes, from approved numbers. Ask by text or voice note and receive the same cited answers, with the source PDFs attached. Messages travel through WhatsApp’s own service.",
      },
      {
        question: "How do we get access?",
        answer:
          "Co-Pilot is currently available by invitation. Request a demo and we will set up a walkthrough on the regulations your team works with.",
      },
    ] satisfies CopilotFaq[],
  },

  cta: {
    title: "See Co-Pilot on your own questions",
    body: "Book a walkthrough and bring the regulations your team works with every day.",
    demoLabel: "Request a demo",
    signInPrefix: "Already have access? ",
    signInLabel: "Sign in",
    backLabel: "All IT solutions",
  },
} as const;
