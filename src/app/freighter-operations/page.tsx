import type { Metadata } from "next";
import {
  FreighterAbout,
  FreighterContact,
  FreighterFeatures,
  FreighterHero,
  FreighterQuote,
} from "@/components/sections/freighter";

export const metadata: Metadata = {
  title: "Freighter Operations",
  description: "Cargo and freighter operations support end to end.",
};

export default function FreighterOperationsPage() {
  return (
    <>
      <FreighterHero />
      <FreighterAbout />
      <FreighterFeatures />
      <FreighterQuote />
      <FreighterContact />
    </>
  );
}
