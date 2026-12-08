import type { Metadata } from "next";
import {
  ContactBlock,
  Hero,
  Mission,
  ServicesStrip,
  TeamStats,
  WhyPolaris,
} from "@/components/sections/home";
import { pageMetadata } from "@/lib/seo";

/**
 * The homepage previously exported no metadata at all and fell back to the
 * layout's defaults. `absoluteTitle` keeps it out of the "%s | Polaris
 * Aviation" template, since the title already carries the brand.
 *
 * prev title: "Polaris Aviation — Forward, Always." — the tagline is still the
 * brand line on the page itself, but in a <title> it spent half the usable
 * characters on words nobody searches for.
 */
export const metadata: Metadata = pageMetadata({
  path: "/",
  absoluteTitle: true,
  title: "Polaris Aviation — DGCA Compliance & Aviation Consultancy",
  description:
    "DGCA regulatory compliance and aviation consultancy for scheduled operators, NSOP, freighter and cargo operations, and ATO/GTO training organisations.",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <WhyPolaris />
      <TeamStats />
      <ServicesStrip />
      {/* prev: <ProjectsPreview /> — the "IT SOLUTIONS / Systems we have
          delivered" band, removed from the landing page on request. The
          component and its export are untouched, so restoring it is this line
          plus the import; the full listing still lives at /it-solution. */}
      <ContactBlock />
    </>
  );
}
