import type { NavItem } from "@/types";

/** Sidebar order matches the reference design, top to bottom. */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Scheduled Operators", href: "/scheduled-operators", icon: "plane-takeoff" },
  { label: "NSOP", href: "/nsop", icon: "target" },
  { label: "Freighter Operations", href: "/freighter-operations", icon: "freighter" },
  { label: "ATO/GTO", href: "/ato-gto", icon: "graduation" },
  { label: "CPL/ATPL", href: "/cpl-atpl", icon: "badge" },
  { label: "Our Achievements", href: "/our-achievements", icon: "award" },
  { label: "Contact Us", href: "/contact-us", icon: "mail" },
  { label: "About Us", href: "/about-us", icon: "info" },
];

/** Reachable from the service cards, not from the sidebar. */
export const secondaryNav: NavItem[] = [
  { label: "Special Projects", href: "/special-projects", icon: "tools" },
];

export const footerNav: NavItem[] = [...mainNav, ...secondaryNav];
