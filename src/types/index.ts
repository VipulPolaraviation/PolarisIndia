export type { IconName, NavItem } from "./nav";
export type { Achievement } from "./achievement";
export type {
  ServiceSummary,
  ServiceDetail,
  ServiceHighlight,
  ServiceOffering,
  ServiceFootnote,
  ServiceProseBlock,
  ServiceAbout,
  ServiceProgramme,
  ServiceClosing,
} from "./service";

import type { IconName } from "./nav";

export interface Stat {
  value: string;
  label: string;
  icon: IconName;
}

export interface Feature {
  title: string;
  /** Short form shown on the card. */
  description: string;
  /** Full copy, when there is more than the card shows. */
  paragraphs?: string[];
  icon: IconName;
}

export interface ContactPayload {
  name: string;
  email: string;
  /** Freighter Operations' form collects this; the enquiry email includes it. */
  phone?: string;
  message: string;
}

export type Theme = "light" | "dark";
