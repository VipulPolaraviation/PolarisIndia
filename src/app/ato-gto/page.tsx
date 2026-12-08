import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "@/components/sections/service";
import { atoGto } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  path: "/ato-gto",
  title: "ATO & GTO DGCA Approvals",
  description:
    "DGCA approvals for Approved and Ground Training Organisations — ATO/GTO setup, training manuals, examiner approvals and continuing compliance support.",
});

export default function AtoGtoPage() {
  return <ServicePage service={atoGto} />;
}
