import type { IconName } from "@/components/ui/Icon/registry";

/** One delivered project or milestone shown on Our Achievements. */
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
