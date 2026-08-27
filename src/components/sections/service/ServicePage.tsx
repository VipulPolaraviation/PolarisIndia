import { ClosingContactBar, CTABand, ContactStrip } from "@/components/sections/shared";
import type { ServiceDetail } from "@/types";
import { ServiceAbout } from "./ServiceAbout";
import { ServiceHero } from "./ServiceHero";
import { ServiceHighlights } from "./ServiceHighlights";
import { ServiceOfferings } from "./ServiceOfferings";
import { ServiceProgrammes } from "./ServiceProgrammes";
import { WhyChoose } from "./WhyChoose";

/**
 * Composes a service page from whichever blocks the content file declares, so
 * Scheduled Operators, NSOP, ATO/GTO and Special Projects share one layout.
 */
export function ServicePage({ service }: { service: ServiceDetail }) {
  const highlightsBelowHero = !service.highlightsOverHero && service.highlights.length > 0;

  return (
    <>
      <ServiceHero service={service} />

      {highlightsBelowHero ? (
        <ServiceHighlights
          highlights={service.highlights}
          variant={service.programmes ? "panel" : "cards"}
        />
      ) : null}

      {service.about ? <ServiceAbout about={service.about} /> : null}

      {service.programmes ? <ServiceProgrammes programmes={service.programmes} /> : null}

      <ServiceOfferings
        offerings={service.offerings}
        title={service.gridTitle}
        icon={service.gridIcon}
        columns={service.gridColumns}
      />

      {service.whyChoose && service.whyChooseTitle ? (
        <WhyChoose title={service.whyChooseTitle} items={service.whyChoose} />
      ) : null}

      {service.closing ? (
        service.closing.ctaLabel ? (
          <CTABand closing={service.closing} />
        ) : (
          <ClosingContactBar title={service.closing.title} />
        )
      ) : null}

      {service.contactStrip ? <ContactStrip /> : null}
    </>
  );
}
