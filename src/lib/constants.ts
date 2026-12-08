export const ROUTES = {
  home: "/",
  scheduledOperators: "/scheduled-operators",
  nsop: "/nsop",
  freighterOperations: "/freighter-operations",
  atoGto: "/ato-gto",
  // prev: cplAtpl: "/cpl-atpl",  — route removed.
  achievements: "/it-solution",
  about: "/about-us",
  contact: "/contact-us",
  contactAnchor: "contact",
} as const;

export const THEME_STORAGE_KEY = "polaris-theme";
/**
 * Where the contact forms post.
 *
 * The Node build uses the app's own route handler. The static cPanel build sets
 * NEXT_PUBLIC_CONTACT_ENDPOINT=/api/contact.php at build time, because there is
 * no Node server on that host.
 */
export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "/api/contact";
