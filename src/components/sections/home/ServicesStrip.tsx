import { ServiceCard } from "@/components/common/ServiceCard";
import { Stagger } from "@/components/motion";
import { Container } from "@/components/ui";
import { services } from "@/config/services";

export function ServicesStrip() {
  return (
    <Container as="section" aria-label="Our services" className="py-12 lg:py-14">
      <Stagger
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6"
        step={70}
      >
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </Stagger>
    </Container>
  );
}
