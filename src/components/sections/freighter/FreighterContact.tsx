import { Icon } from "@/components/ui/Icon";
import { Button, Container } from "@/components/ui";
import { freighterContent } from "@/content/services/freighter-operations";

/**
 * Closing contact band: circular icon, copy, and the CTA.
 *
 * Wraps below 768px, where the design gives the button its own full-width row
 * rather than letting it squeeze beside the text.
 */
export function FreighterContact() {
  const { contact } = freighterContent;

  return (
    <Container as="section" aria-label="Contact Polaris Aviation" className="pt-5 pb-9 md:pb-14">
        <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-(--band) p-6 md:flex-nowrap md:gap-6 md:p-7">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-(--border) bg-(--card) text-(--accent) md:h-16 md:w-16">
            <Icon name={contact.icon} size={28} />
          </span>

          <div className="flex-1 basis-[calc(100%-4rem)] md:basis-auto">
            <h2 className="text-lg font-bold">{contact.title}</h2>
            <p className="mt-2 mb-0 text-base leading-relaxed text-(--text)">{contact.body}</p>
          </div>

          <Button
            href={contact.ctaHref}
            className="w-full justify-between md:w-auto md:min-w-45"
            iconRight={<Icon name="send" size={16} />}
          >
            {contact.ctaLabel}
          </Button>
        </div>
    </Container>
  );
}
