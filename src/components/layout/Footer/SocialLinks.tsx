import { siteConfig } from "@/config/site";

/**
 * Footer row of official profile links.
 *
 * Brand marks are inline SVG because lucide-react dropped its brand icons at
 * v1.0 — `linkedin`, `facebook` and `instagram` no longer exist in the package,
 * and its `x` is the close/cross glyph, not the company's logo. These paths are
 * the official single-colour marks, drawn at 24×24 and recoloured by
 * `currentColor` so they follow the theme like every other footer icon.
 *
 * Only profiles with a URL in siteConfig.social are rendered. An unset one
 * disappears rather than shipping an icon that goes nowhere, so the row stays
 * correct while the remaining accounts are still being set up.
 */

interface Profile {
  key: keyof typeof siteConfig.social;
  label: string;
  /** 24×24 viewBox path for the brand mark. */
  path: string;
}

const PROFILES: Profile[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    key: "facebook",
    label: "Facebook",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    key: "x",
    label: "X",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644z",
  },
  {
    key: "instagram",
    label: "Instagram",
    path: "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06L12 2.16zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm7.846-10.405a1.441 1.441 0 11-2.881 0 1.441 1.441 0 012.881 0z",
  },
];

export function SocialLinks() {
  const shown = PROFILES.filter((p) => siteConfig.social[p.key].length > 0);
  if (shown.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold text-(--heading)">Follow us</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2.5">
        {shown.map((profile) => (
          <li key={profile.key}>
            <a
              href={siteConfig.social[profile.key]}
              target="_blank"
              /* `me` marks these as the company's own profiles, which is the
                 link-level counterpart of `sameAs` in the structured data. */
              rel="noreferrer me"
              aria-label={`Polaris Aviation on ${profile.label}`}
              title={profile.label}
              className="inline-flex size-10 items-center justify-center rounded-full border border-(--border) bg-(--card) text-(--heading) transition-colors duration-200 hover:border-(--accent)/40 hover:bg-(--nav-hover-bg) hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="size-[18px]"
              >
                <path d={profile.path} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
