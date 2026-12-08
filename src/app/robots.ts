import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Emitted as a static /robots.txt by the export build.
 *
 * The site has nothing to hide from crawlers, so the only job here is to point
 * them at the sitemap — before this, /robots.txt returned the 404 page.
 */
/**
 * Required by `output: "export"`. These are Route Handlers, and the export
 * build refuses to emit one unless it is explicitly static — the build fails
 * with "export const dynamic = \"force-static\" ... not configured on route
 * /robots.txt". Nothing here reads the request, so static is correct.
 */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
