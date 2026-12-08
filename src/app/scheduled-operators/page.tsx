import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "@/components/sections/service";
import { scheduledOperators } from "@/content/services";

export const metadata: Metadata = pageMetadata({
  path: "/scheduled-operators",
  title: "Scheduled Operator DGCA Compliance",
  description:
    "DGCA compliance for scheduled air transport operators — AOC approvals, operations manuals, flight safety documentation and audit readiness in India.",
});

export default function ScheduledOperatorsPage() {
  return <ServicePage service={scheduledOperators} />;
}
