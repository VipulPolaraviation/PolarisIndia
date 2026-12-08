import type { IconName } from "@/components/ui/Icon/registry";

/** One delivered project or milestone shown on IT SOLUTIONS. */
export interface Achievement {
  slug: string;
  title: string;
  /** One or two sentences: what it was and what it delivered. */
  summary: string;
  /** Grouping label used by the filter row, e.g. "DGCA Approvals". */
  category: string;
  /** Free-form year or range, e.g. "2024" or "2023–2024". */
  year?: string;
  /** Capabilities, stack or regulatory scope. */
  tags: string[];
  /** Outward link — repository, case study or press item. */
  href?: string;
  /**
   * One line under the title, in the accent colour.
   *
   * Setting this AND `href` switches the card to the linked variant: the whole
   * surface becomes clickable through a stretched link on the title, with an ↗
   * badge and an "Explore" footer. Gating on both is deliberate — an entry that
   * only has `href` keeps the plain "View details" button, so adding a link to
   * one of the other projects does not silently restyle its card.
   */
  tagline?: string;
  /** Short labels under the summary on the linked variant, e.g. the libraries. */
  chips?: string[];
  /** Footer label on the linked variant. Defaults to "Explore". */
  exploreLabel?: string;
  /** Optional headline numbers for the card. */
  metrics?: { label: string; value: string }[];
  icon?: IconName;
  /** Promotes the entry to the featured block above the grid. */
  featured?: boolean;
  /**
   * Held back from the page. Use for a project whose description has not been
   * confirmed yet — the entry keeps its place in the file without publishing
   * anything unverified.
   */
  pending?: boolean;
}
