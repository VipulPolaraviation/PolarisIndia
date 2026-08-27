import {
  ContactBlock,
  Hero,
  Mission,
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
      <ContactBlock />
    </>
  );
}
