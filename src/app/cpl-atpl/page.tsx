import type { Metadata } from "next";
import { CplBanner, CplCards, CplHero, CplWebsiteBand } from "@/components/sections/cpl";

export const metadata: Metadata = {
  title: "CPL / ATPL",
  description:
    "Join the Polaris family — commercial and airline transport pilot licence pathways with world-class training.",
};

export default function CplAtplPage() {
  return (
    <>
      <CplHero />
      <CplCards />
      <CplBanner />
      <CplWebsiteBand />
    </>
  );
}
