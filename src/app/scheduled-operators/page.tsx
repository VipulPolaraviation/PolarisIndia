import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/service";
import { scheduledOperators } from "@/content/services";

export const metadata: Metadata = {
  title: scheduledOperators.title,
  description: scheduledOperators.excerpt,
};

export default function ScheduledOperatorsPage() {
  return <ServicePage service={scheduledOperators} />;
}
