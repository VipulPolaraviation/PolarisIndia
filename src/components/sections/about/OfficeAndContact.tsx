import Image from "next/image";
import { Card, Container, Icon } from "@/components/ui";
import { Stagger } from "@/components/motion";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/config/site";

/** Office card with the tower photo, next to a short get-in-touch card. */
export function OfficeAndContact() {
  const { office, getInTouch } = aboutContent;

  return (
    <Container as="section" className="py-8">
      <Stagger className="grid gap-6 lg:grid-cols-2" step={130}>
        <Card interactive className="grid gap-6 p-5 sm:grid-cols-[120px_1fr]">
          <div className="relative h-40 overflow-hidden rounded-xl sm:h-full sm:min-h-40">
            <Image
              src={office.image}
              alt={office.imageAlt}
              fill
              sizes="120px"
              className="object-cover"
            />
          </div>

          <div className="py-2">
            <h2 className="text-lg font-bold">{office.title}</h2>
            <span className="short-rule mt-2" />

            <div className="mt-5 space-y-4 text-[13px]">
              <p className="flex gap-2.5 text-(--heading)">
                <Icon name="location" size={16} className="mt-0.5 text-(--accent)" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2} {siteConfig.address.line3}
                </span>
              </p>
              <p className="flex gap-2.5">
                <Icon name="mail" size={16} className="mt-0.5 text-(--accent)" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-(--heading) hover:text-(--accent)"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
        </Card>

        <Card interactive className="p-7">
          <h2 className="text-lg font-bold">{getInTouch.title}</h2>
          <span className="short-rule mt-2" />
          <p className="mt-5 text-[13px] leading-relaxed text-(--text)">{getInTouch.body}</p>

          <div className="mt-6 space-y-3 text-[13px]">
            <p className="flex gap-2.5">
              <Icon name="mail" size={16} className="mt-0.5 text-(--accent)" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="break-all text-(--heading) hover:text-(--accent)"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="flex gap-2.5">
              <Icon name="phone" size={16} className="mt-0.5 text-(--accent)" />
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="text-(--heading) hover:text-(--accent)"
              >
                {siteConfig.phone}
              </a>
            </p>
          </div>
        </Card>
      </Stagger>
    </Container>
  );
}
