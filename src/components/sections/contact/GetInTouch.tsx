import { InfoRow } from "@/components/common/InfoRow";
import { ContactForm } from "@/components/forms";
import { Stagger } from "@/components/motion";
import { Card, Container, Divider, IconBadge } from "@/components/ui";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/config/site";

/**
 * Details card on the left, message form card on the right. Lives on the merged
 * About Us page as its #contact section.
 */
export function GetInTouch() {
  const { getInTouchTitle, formTitle, assurance } = contactContent;

  return (
    <Container as="section" id="contact" aria-labelledby="get-in-touch" className="scroll-mt-28 py-10">
      <Stagger className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]" step={130}>
        {/* h-full on both cards: Stagger wraps each child in a full-height
            Reveal, so the two wrappers already match, but a Card sizes to its
            own content inside one. That left the form card 61px short of the
            details card, so the two panels ended at different heights. */}
        <Card className="h-full p-5 sm:p-7">
          <h2 id="get-in-touch" className="text-lg font-bold tracking-tight uppercase">
            {getInTouchTitle}
          </h2>

          <div className="mt-7 space-y-5">
            <InfoRow icon="phone" label="Call us">
              <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-(--accent)">
                {siteConfig.phone}
              </a>
            </InfoRow>
            <Divider />
            <InfoRow icon="location" label="FIND US">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="block font-normal transition-colors hover:text-(--accent)"
                aria-label="Open the  Polaris Aviation office location in Google Maps"
              >
                <p>{siteConfig.address.line1}</p>
                <p>{siteConfig.address.line2}</p>
                <p>{siteConfig.address.line3}</p>
              </a>
            </InfoRow>
            <Divider />
            <InfoRow icon="mail" label="email us">
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-(--accent)">
                {siteConfig.email}
              </a>
            </InfoRow>
          </div>

          <Card tone="alt" className="mt-7 flex gap-4 p-4">
            <IconBadge name={assurance.icon} size="sm" />
            <div>
              {/* prev: <h3 className="text-[13px] font-semibold"> */}
              <h3 className="text-base font-semibold">{assurance.title}</h3>
              {/* prev: className="mt-1 text-[12px] leading-relaxed text-(--text)" */}
              <p className="mt-1 text-sm leading-relaxed text-(--text)">{assurance.body}</p>
            </div>
          </Card>
        </Card>

        <Card className="h-full p-5 sm:p-7">
          <h2 className="text-xl font-bold tracking-tight uppercase">{formTitle}</h2>
          <span className="short-rule mt-3" />
          <ContactForm className="mt-6" messageRows={7} />
        </Card>
      </Stagger>
    </Container>
  );
}
