import type { Metadata } from "next";
import { ServicePage } from "@/components/sections/service";
import { specialProjects } from "@/content/services";

export const metadata: Metadata = {
  title: specialProjects.title,
  description: specialProjects.excerpt,
};

export default function SpecialProjectsPage() {
  return <ServicePage service={specialProjects} />;
}
