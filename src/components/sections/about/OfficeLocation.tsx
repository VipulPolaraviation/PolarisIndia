import { Reveal } from "@/components/motion";
import { Card, Container, Icon } from "@/components/ui";
import { siteConfig } from "@/config/site";

/** Live Google map centered on the configured  Polaris Aviation office. */
export function OfficeLocation() {
  const address = `${siteConfig.address.line1} ${siteConfig.address.line2} ${siteConfig.address.line3}`;
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const placeQuery = `place_id:${siteConfig.mapsPlaceId}`;
  const mapSrc = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(placeQuery)}&zoom=17`
    : `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapsPlaceName)}&ll=${encodeURIComponent(siteConfig.mapsCoordinates)}&z=17&t=k&output=embed`;

  return (
    <Container
      as="section"
      id="location"
      aria-labelledby="location-title"
      className="scroll-mt-28 py-10"
    >
      <Card as={Reveal} className="overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-(--border) p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 id="location-title" className="text-xl font-bold">
              {siteConfig.mapsPlaceName}
            </h2>
            <p className="mt-1 text-sm text-(--text)">{address}</p>
          </div>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
          >
            Open in Google Maps
            <Icon name="arrow-up-right" size={16} />
          </a>
        </div>

        <iframe
          title=" Polaris Aviation office location"
          src={mapSrc}
          width="100%"
          height="460"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block min-h-80 w-full border-0 sm:min-h-96"
        />
      </Card>
    </Container>
  );
}
