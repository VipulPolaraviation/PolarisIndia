import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Emitted as a static /sitemap.xml by the export build.
 *
 * Routes are listed by hand rather than discovered: the app has nine of them
 * and a wrong entry is worse than a missing one. Add a route here whenever a
 * page.tsx is added — nothing else generates this list.
 *
 * `priority` is deliberately omitted. Google has said for years that it
 * ignores the field, and a made-up number is noise in a file that is otherwise
 * a plain statement of fact.
 */
const ROUTES = [
  "",
  "/scheduled-operators",
  "/nsop",
  "/freighter-operations",
  "/ato-gto",
  "/it-solution",
  "/it-solution/polaris-co-pilot",
  "/about-us",
  "/contact-us",
] as const;

/**
 * Required by `output: "export"`. These are Route Handlers, and the export
 * build refuses to emit one unless it is explicitly static — the build fails
 * with "export const dynamic = \"force-static\" ... not configured on route
 * /sitemap.xml". Nothing here reads the request, so static is correct.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "monthly" as const,
  }));
}
