import { NewsletterForm } from "@/components/forms";
import { Card, Container, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { freighterContent } from "@/content/services";

export function FreighterContact() {
  const { contact } = freighterContent;

  return (
    <Container as="section" aria-labelledby="freighter-contact" className="py-8">
      <Card as={Reveal} className="grid gap-9 p-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:p-9">
        <div>
          <h2 id="freighter-contact" className="text-2xl font-bold">
            {contact.title}
          </h2>
          <span className="short-rule mt-3" />
          <p className="mt-4 text-sm text-(--text)">{contact.subtitle}</p>

          <ul className="mt-7 space-y-5">
            <li className="flex items-start gap-3">
              <IconBadge name="location" tone="solid" size="sm" />
              <div /* prev: text-[13px] */ className="text-sm text-(--heading)">
                {contact.address.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </li>
            <li className="flex items-start gap-3">
              <IconBadge name="clock" tone="solid" size="sm" />
              <div /* prev: text-[13px] */ className="text-sm text-(--heading)">
                {contact.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </li>
            <li className="flex items-start gap-3">
              <IconBadge name="mail" tone="solid" size="sm" />
              <a
                href={`mailto:${contact.email}`}
                /* prev: text-[13px] */ className="text-sm text-(--heading) hover:text-(--accent)"
              >
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <NewsletterForm submitLabel={contact.submitLabel} termsLabel={contact.termsLabel} />
      </Card>
    </Container>
  );
}
