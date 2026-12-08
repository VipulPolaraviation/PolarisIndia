import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  FreighterAbout,
  FreighterContact,
  FreighterHero,
  FreighterServices,
} from "@/components/sections/freighter";

/**
 * Freighter Operations.
 *
 * Replaces the "Coming Soon" placeholder with the prepared page. `robots` no
 * longer carries `index: false` — that was there only while the route was a
 * stub, and the supplied package likewise ships a noindex tag to be removed on
 * approval.
 */
export const metadata: Metadata = pageMetadata({
  path: "/freighter-operations",
  title: "Freighter & Air Cargo Compliance",
  description:
    "DGCA regulatory consultancy for air cargo operators — initial NOC, air operator certification, freighter configuration and dangerous goods compliance.",
});

export default function FreighterOperationsPage() {
  return (
    <>
      <FreighterHero />
      <FreighterAbout />
      <FreighterServices />
      <FreighterContact />
    </>
  );
}
