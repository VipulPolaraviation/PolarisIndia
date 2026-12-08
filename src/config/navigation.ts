import type { NavItem } from "@/types";

/** Primary navigation shared by the desktop row, mobile sheet and footer. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Scheduled Operators", href: "/scheduled-operators", icon: "plane-takeoff" },
  { label: "NSOP", href: "/nsop", icon: "target" },
  { label: "Freighter Operations", href: "/freighter-operations", icon: "freighter" },
  { label: "ATO/GTO", href: "/ato-gto", icon: "graduation" },
  // prev: { label: "CPL/ATPL", href: "/cpl-atpl", icon: "badge" },
  // Route removed entirely, so the tab goes with it — this list drives the
  // desktop row, the mobile sheet and the footer links alike.
  { label: "IT SOLUTIONS", href: "/it-solution", icon: "award" },
  { label: "About Us", href: "/about-us", icon: "info" },
  { label: "Contact Us", href: "/contact-us", icon: "mail" },
];

export const secondaryNav: NavItem[] = [];

export const footerNav: NavItem[] = [...mainNav, ...secondaryNav];
