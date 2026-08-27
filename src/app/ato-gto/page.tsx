import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/service";
import { atoGto } from "@/content/services";

export const metadata: Metadata = {
  title: atoGto.title,
  description: atoGto.excerpt,
};

export default function AtoGtoPage() {
  return <ServicePage service={atoGto} />;
}
