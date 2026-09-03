import type { Metadata } from "next";
import { FreighterHero } from "@/components/sections/freighter";
import { ContactBlock } from "@/components/sections/home";

export const metadata: Metadata = {
  title: "Freighter Operations",
  description: "Cargo and freighter operations support end to end.",
};

export default function FreighterOperationsPage() {
  return (
    <>
      <FreighterHero />
      <ContactBlock />
    </>
  );
}
