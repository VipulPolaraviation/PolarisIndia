export const ROUTES = {
  home: "/",
  scheduledOperators: "/scheduled-operators",
  nsop: "/nsop",
  freighterOperations: "/freighter-operations",
  specialProjects: "/special-projects",
  atoGto: "/ato-gto",
  cplAtpl: "/cpl-atpl",
  achievements: "/our-achievements",
  about: "/about-us",
  /**
   * Contact Us was merged into About Us; every "contact us" button deep-links
   * to that page's contact section. /contact-us still redirects there, see
   * next.config.ts.
   */
  contact: "/about-us#contact",
  /** Anchor id on the About page's contact section. */
  contactAnchor: "contact",
} as const;

export const THEME_STORAGE_KEY = "polaris-theme";
export const CONTACT_ENDPOINT = "/api/contact";
