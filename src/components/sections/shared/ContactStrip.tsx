import { InfoRow } from "@/components/common/InfoRow";
import { Card, Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { siteConfig } from "@/config/site";

/** Phone / address / email row that closes the inner pages. */
export function ContactStrip({ tone = "surface" }: { tone?: "surface" | "band" }) {
  return (
    <Container as="section" aria-label="Contact details" className="py-4">
      <Card
        as={Reveal}
        tone={tone}
        flat={tone === "band"}
        className="grid gap-7 p-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-(--border)"
      >
        <div className="md:pr-7">
          <InfoRow icon="phone" label="Call Us">
            <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-(--accent)">
              {siteConfig.phone}
            </a>
          </InfoRow>
        </div>

        <div className="md:px-7">
          <InfoRow icon="location" label="Visit Us">
            <p className="font-normal">{siteConfig.address.line1}</p>
            <p className="font-normal">
              {siteConfig.address.line2} {siteConfig.address.line3}
            </p>
          </InfoRow>
        </div>

        <div className="md:pl-7">
          <InfoRow icon="mail" label="Email Us">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-normal break-all hover:text-(--accent)"
            >
              {siteConfig.email}
            </a>
          </InfoRow>
        </div>
      </Card>
    </Container>
  );
}
