import {
  ContactBlock,
  Hero,
  Mission,
  ProjectsPreview,
  ServicesStrip,
  TeamStats,
  WhyPolaris,
} from "@/components/sections/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Mission />
      <WhyPolaris />
      <TeamStats />
      <ServicesStrip />
      <ProjectsPreview />
      <ContactBlock />
    </>
  );
}
