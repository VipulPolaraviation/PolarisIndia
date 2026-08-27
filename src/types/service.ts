import type { IconName } from "@/components/ui/Icon/registry";

/** Card shown in the services strip on the home page. */
export interface ServiceSummary {
  slug: string;
  title: string;
  href: string;
  icon: IconName;
  image: string;
  /** Short blurb, used on cards and meta descriptions. */
  excerpt: string;
}

export interface ServiceHighlight {
  title: string;
  description: string;
  icon: IconName;
}

/** One tile in a regulatory services grid. */
export interface ServiceOffering {
  title: string;
  icon: IconName;
}

export interface ServiceFootnote {
  before: string;
  linkLabel: string;
  linkHref: string;
  after: string;
}

export interface ServiceProseBlock {
  heading?: string;
  paragraphs: string[];
}

export interface ServiceAbout {
  /** Either a photo or a large tinted icon leads the block. */
  image?: string;
  imageAlt?: string;
  icon?: IconName;
  blocks: ServiceProseBlock[];
  footnote?: ServiceFootnote;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ServiceProgramme {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export interface ServiceClosing {
  /** Rendered one line per entry. */
  title: string[];
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  icon?: IconName;
}

/** Full copy for a service page. Blocks are optional so one type covers every layout. */
export interface ServiceDetail extends ServiceSummary {
  eyebrow?: string;
  /** Heading lines; the last line renders in the accent colour when `accentLast`. */
  heading: string[];
  accentLast?: boolean;
  /** Index of the first heading line rendered in the accent colour. */
  accentFrom?: number;
  subheading?: string;
  ctaLabel?: string;
  ctaHref?: string;
  intro: string;
  imageAlt?: string;
  highlights: ServiceHighlight[];
  /** Floats the highlight card over the hero, as on Scheduled Operators. */
  highlightsOverHero?: boolean;
  about?: ServiceAbout;
  gridTitle?: string;
  gridIcon?: IconName;
  gridColumns?: 4 | 6;
  offerings: ServiceOffering[];
  programmes?: ServiceProgramme[];
  whyChooseTitle?: string;
  whyChoose?: ServiceHighlight[];
  closing?: ServiceClosing;
  /** Adds the phone / address / email strip above the footer. */
  contactStrip?: boolean;
}
