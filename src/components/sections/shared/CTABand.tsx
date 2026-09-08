import { Button, Card, Container, Icon, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ROUTES } from "@/lib/constants";
import type { ServiceClosing } from "@/types";

/** Pale blue band: icon, headline, blurb, and a button on the right. */
export function CTABand({ closing }: { closing: ServiceClosing }) {
  return (
    <Container as="section" className="py-8">
      <Card as={Reveal} tone="band" flat className="flex flex-col gap-6 p-5 sm:p-7 lg:flex-row lg:items-center">
        <IconBadge name={closing.icon ?? "phone-call"} tone="outline" size="lg" />

        <div className="flex-1">
          <h2 className="text-lg font-bold">{closing.title.join(" ")}</h2>
          {closing.body ? (
            /* prev: className="mt-2 max-w-xl text-[13px] leading-relaxed text-(--text)" */
            <p className="mt-2 max-w-xl text-base leading-relaxed text-(--text)">
              {closing.body}
            </p>
          ) : null}
        </div>

        {closing.ctaLabel ? (
          <Button
            href={closing.ctaHref ?? ROUTES.contact}
            size="lg"
            className="w-full justify-between lg:w-72"
            iconRight={<Icon name="arrow-right" size={18} />}
          >
            {closing.ctaLabel}
          </Button>
        ) : null}
      </Card>
    </Container>
  );
}
