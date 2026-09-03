import { ServiceCard } from "@/components/common/ServiceCard";
import { Stagger } from "@/components/motion";
import { Container } from "@/components/ui";
import { services } from "@/config/services";

export function ServicesStrip() {
  return (
    <Container
      as="section"
      aria-label="Our services"
      className="py-12 lg:py-14 2xl:!max-w-[1600px]"
    >
      <Stagger
        className="grid grid-cols-1 gap-5 min-[440px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 xl:gap-6"
        step={70}
      >
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </Stagger>
    </Container>
  );
}
