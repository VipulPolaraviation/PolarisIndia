import { InfoRow } from "@/components/common/InfoRow";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion";
import { Card, Container } from "@/components/ui";
import { siteConfig } from "@/config/site";

/** Contact details on the left, message form on the right. */
export function ContactBlock() {
  return (
    <Container as="section" aria-labelledby="contact-title" className="pb-4">
      <Card as={Reveal} className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-8">
        <div className="space-y-6">
          <InfoRow icon="phone" label="Call us">
            <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-(--accent)">
              {siteConfig.phone}
            </a>
          </InfoRow>

          <InfoRow icon="location" label="Find us">
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="block transition-colors hover:text-(--accent)"
              aria-label="Open the  Polaris Aviation office location in Google Maps"
            >
              <p>{siteConfig.address.line1}</p>
              <p>
                {siteConfig.address.line2} {siteConfig.address.line3}
              </p>
            </a>
          </InfoRow>

          <InfoRow icon="mail" label="email us">
            <a
              href={`mailto:${siteConfig.email}`}
              className="break-all hover:text-(--accent)"
            >
              {siteConfig.email}
            </a>
          </InfoRow>
        </div>

        <div className="lg:border-l lg:border-(--border) lg:pl-8">
          <h2 id="contact-title" className="text-xl font-bold tracking-tight uppercase sm:text-2xl">
            Leave us a message!
          </h2>
          <span className="short-rule mt-3" />
          <ContactForm className="mt-6" />
        </div>
      </Card>
    </Container>
  );
}
