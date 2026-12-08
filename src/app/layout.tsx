import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { PageShell } from "@/components/layout";
import { siteConfig } from "@/config/site";
import { businessJsonLd } from "@/lib/seo";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Absolute base for canonical and Open Graph URLs.
 *
 * Without it, the `alternates.canonical` paths on the inner pages resolve
 * against localhost at build time, so production would ship canonical tags
 * pointing at a dev machine. Override per-environment with NEXT_PUBLIC_SITE_URL
 * (Vercel preview deployments, staging domains).
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || siteConfig.url;

/**
 * Site-wide defaults only.
 *
 * Deliberately NO `alternates` and NO `openGraph.url` here. Next merges
 * metadata shallowly, so a value set at this level is inherited by every page
 * that does not override it — which is how four service pages ended up naming
 * the homepage as their canonical, telling Google they were duplicates of it.
 *
 * Canonical, og:url and the share image are set per page through
 * `pageMetadata()` in src/lib/seo.ts. The title template and the robots default
 * stay here because they genuinely are site-wide.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Who this business is, for search engines. Site-wide, so it is here
            rather than on one page. The object is ours, not user input. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        {/* Without JS the reveal wrappers would never un-hide, so force them visible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <ThemeProvider>
          <PageShell>{children}</PageShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
