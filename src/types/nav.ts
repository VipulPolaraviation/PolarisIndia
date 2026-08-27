// The icon registry is the single source of truth for glyph names.
export type { IconName } from "@/components/ui/Icon/registry";

import type { IconName } from "@/components/ui/Icon/registry";

export interface NavItem {
  /** Label shown in the sidebar. */
  label: string;
  /** Route path, must match a folder under src/app. */
  href: string;
  icon: IconName;
}
