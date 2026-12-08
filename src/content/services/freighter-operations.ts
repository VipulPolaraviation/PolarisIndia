import type { IconName } from "@/components/ui/Icon/registry";
import { ROUTES } from "@/lib/constants";

/**
 * Freighter Operations copy.
 *
 * Replaces the earlier placeholder, which was filler from the design tool
 * ("Sample text…", "Gifts", "No Coding") and drove a "Coming Soon" page.
 *
 * Source: the prepared standalone page in polaris-freighter-operations/, whose
 * CONTENT.md is the approved wording. Reproduced verbatim — the only change is
 * that CTAs point at the in-app /contact-us route rather than the absolute
 * https://www.polarisaviation.in/contact-us URL the standalone build needed.
 *
 * Per that package's own note, the underlying DGCA reference (CAR Section 3,
 * Series C, Part IV) was used for topic coverage only. Fees, financial
 * thresholds, foreign-investment limits, aircraft age limits and validity
 * periods are deliberately NOT reproduced — do not add them without checking
 * the current published rules.
 */

export interface FreighterHighlight {
  title: string;
  description: string;
  icon: IconName;
}

export interface FreighterService {
  title: string;
  description: string;
  icon: IconName;
}

export interface FreighterContent {
  hero: {
    /** Rendered one line per entry, matching the design's <br> split. */
    heading: string[];
    intro: string;
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  highlights: FreighterHighlight[];
  about: {
    image: string;
    imageAlt: string;
    paragraphs: string[];
    /** Closing line carrying the outbound DGCA link. */
    footnote: { before: string; linkLabel: string; linkHref: string; after: string };
  };
  services: {
    title: string;
    icon: IconName;
    items: FreighterService[];
  };
  contact: {
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    icon: IconName;
  };
}

export const freighterContent: FreighterContent = {
  hero: {
    heading: ["Freighter", "Operations"],
    intro:
      "Polaris Aviation provides regulatory consultancy for scheduled and non-scheduled air cargo operators. From initial approvals and aircraft induction to operational readiness and continuing compliance, we help you prepare the documentation, procedures and systems needed for safe freighter operations. Our guidance brings aircraft, people and cargo processes together around the requirements applicable to your operation.",
    ctaLabel: "Contact Us",
    ctaHref: ROUTES.contact,
    // prev: an SIA Cargo 747 (ran off the frame), then an Air China Cargo A330.
    // This is an IndiGo CarGo A321F — an Indian freighter, which is who this
    // page is written for, and still under the Pexels licence so it carries no
    // attribution obligation. Credit: Pexels photo 31447108.
    // The aircraft is illustrative, not a claim of a client relationship.
    image: "/images/freighter/freighter_hero_indigo_cargo.webp",
    imageAlt: "IndiGo CarGo freighter aircraft on the runway",
  },

  highlights: [
    {
      title: "DGCA Compliance",
      description: "Clear guidance on the requirements applicable to your cargo operation.",
      icon: "shield-check",
    },
    {
      title: "Operational Readiness",
      description: "Aircraft, manuals, personnel and cargo procedures prepared together.",
      icon: "badge-check",
    },
    {
      title: "Continuing Support",
      description: "Practical assistance from initial planning through ongoing operations.",
      icon: "users",
    },
  ],

  about: {
    // prev: a Cathay Pacific 747 freighter. Indian carrier now, to match the
    // rest of the site. Pexels has exactly one Indian freighter photograph and
    // it is already on this page's hero, so this is an Air India widebody at
    // Mumbai rather than a dedicated freighter — the alt text says so rather
    // than implying a cargo aircraft.
    // Credit: Pexels (free licence, no attribution required), photo 31714255.
    // The aircraft is illustrative, not a claim of a client relationship.
    image: "/images/freighter/freighter_about_ai777.webp",
    imageAlt: "Air India Boeing 777 at a stand at Mumbai airport",
    paragraphs: [
      "Freighter operations are dedicated to the transport of cargo and mail. Establishing an air cargo service involves more than acquiring an aircraft: the operator needs suitable maintenance support, trained personnel, reliable load control, cargo-handling procedures and the appropriate operating approvals.",
      "We support new and existing operators across these requirements, using DGCA Civil Aviation Requirements and the applicable certification guidance to structure the compliance work. Our approach covers operational documentation, aircraft readiness, training, safety and regulatory coordination, with the scope tailored to the proposed aircraft and operation.",
    ],
    footnote: {
      before: "For current regulations and guidance, visit the ",
      linkLabel: "DGCA website",
      linkHref: "https://www.dgca.gov.in/",
      after:
        ". The requirements applicable to each project are reviewed against the latest published rules and approvals.",
    },
  },

  services: {
    title: "Air Cargo Operations Services",
    icon: "plane",
    items: [
      {
        title: "Initial NOC & Project Planning",
        description:
          "Support with the proposed operating model, project feasibility report, ownership documentation and initial No Objection Certificate application.",
        icon: "clipboard-check",
      },
      {
        title: "Air Operator Certification",
        description:
          "Guidance through the applicable certification process, compliance statements and supporting evidence for scheduled or non-scheduled cargo operations.",
        icon: "shield-check",
      },
      {
        title: "Aircraft Acquisition & Induction",
        description:
          "Regulatory coordination for purchase or lease, import permissions, registration, airworthiness documentation and aircraft endorsement.",
        icon: "plane",
      },
      {
        title: "Freighter Configuration",
        description:
          "Review of cargo configuration documentation, fire protection, emergency access, cargo restraint and approved floor-loading limitations.",
        icon: "badge-check",
      },
      {
        title: "Continuing Airworthiness",
        description:
          "Assistance with maintenance programmes, approved maintenance arrangements, technical records and continued aircraft airworthiness.",
        icon: "wrench",
      },
      {
        title: "Operational Manuals",
        description:
          "Preparation and review of operations manuals, the Minimum Equipment List, standard operating procedures and cargo-specific documentation.",
        icon: "book-check",
      },
      {
        title: "Cargo Handling & Load Control",
        description:
          "Procedures for loading, restraint, weight and balance, load and trim sheets, ground handling and preservation of flight records.",
        icon: "scale",
      },
      {
        title: "Dangerous Goods Compliance",
        description:
          "Support with applicable approvals, acceptance and handling procedures, and initial and recurrent dangerous goods training programmes.",
        icon: "clipboard-list",
      },
      {
        title: "Personnel Approvals & Training",
        description:
          "Guidance on qualifications, approvals and training for flight crew, engineers, flight dispatchers, loadmasters and cargo-handling personnel.",
        icon: "user-round",
      },
      {
        title: "Flight Safety & Security",
        description:
          "Support for safety management, operational risk assessments, emergency response and coordination of applicable BCAS security requirements.",
        icon: "shield-check",
      },
      {
        title: "Demonstrations & Proving Flights",
        description:
          "Preparation for DGCA demonstrations of dispatch, load control, emergency procedures and proving flights, as applicable to the operation.",
        icon: "plane-takeoff",
      },
      {
        title: "Renewals & Ongoing Compliance",
        description:
          "Assistance with renewal readiness, regulatory reporting, aircraft or operational changes and permissions for proposed international cargo services.",
        icon: "folder",
      },
    ],
  },

  contact: {
    title: "Let's Prepare Your Freighter Operations for Take-off.",
    body: "Tell us about your proposed cargo service or existing operation. We will help map the compliance path.",
    ctaLabel: "Contact Us",
    ctaHref: ROUTES.contact,
    icon: "phone-call",
  },
};
