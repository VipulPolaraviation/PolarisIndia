import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "@/components/sections/service";
import { nsop } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  path: "/nsop",
  title: "NSOP Approvals & DGCA Compliance",
  description:
    "NSOP approvals and DGCA compliance for non-scheduled operators — permits, operations manuals, continuing airworthiness and renewal support in India.",
});

export default function NsopPage() {
  return <ServicePage service={nsop} />;
}
