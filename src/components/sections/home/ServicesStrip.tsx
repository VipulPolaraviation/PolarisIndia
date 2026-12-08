import { ServiceCard } from "@/components/common/ServiceCard";
import { Stagger } from "@/components/motion";
import { Container } from "@/components/ui";
import { services } from "@/config/services";

export function ServicesStrip() {
  return (
    <Container
      as="section"
      aria-label="Our services"
      className="py-12 lg:py-14"
    >
      {/* Column counts track the number of services, which is 4 since CPL/ATPL
          was removed. It was 1/2/3/5 while there were five cards; left at 5 the
          row filled only four fifths of the strip and every card rendered a
          fifth narrower than intended. The 3-column step is gone too — four
          cards across three columns strands one on a second row. */}
      <Stagger
        className="grid grid-cols-1 gap-5 min-[440px]:grid-cols-2 lg:grid-cols-4 xl:gap-6"
        step={70}
      >
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </Stagger>
    </Container>
  );
}
