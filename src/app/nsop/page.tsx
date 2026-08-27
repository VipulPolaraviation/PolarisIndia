import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/service";
import { nsop } from "@/content/services";

export const metadata: Metadata = {
  title: nsop.title,
  description: nsop.excerpt,
};

export default function NsopPage() {
  return <ServicePage service={nsop} />;
}
