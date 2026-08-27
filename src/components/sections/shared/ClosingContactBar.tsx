import { Card, Container, Divider, IconBadge } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { siteConfig } from "@/config/site";

const items = [
  {
    icon: "phone" as const,
    label: "Call Us",
    lines: [siteConfig.phone],
  },
  {
    icon: "location" as const,
    label: "Visit Us",
    lines: [
      siteConfig.address.line1,
      `${siteConfig.address.line2} ${siteConfig.address.line3}`,
    ],
  },
  {
    icon: "mail" as const,
    label: "Email Us",
    lines: [siteConfig.email],
  },
];

/** Scheduled Operators closes with a headline and the contact details inline. */
export function ClosingContactBar({ title }: { title: string[] }) {
  return (
    <Container as="section" aria-label="Get in touch" className="py-8">
      <Card as={Reveal} tone="band" flat className="flex flex-col gap-6 p-7 lg:flex-row lg:items-center">
        <h2 className="max-w-64 text-base leading-snug font-bold">
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <Divider orientation="vertical" className="hidden h-14 lg:block" />

        <div className="grid flex-1 gap-6 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <IconBadge name={item.icon} tone="solid" size="sm" />
              <div>
                <p className="text-xs font-medium text-(--accent)">{item.label}</p>
                {item.lines.map((line) => (
                  <p key={line} className="text-[12px] leading-snug text-(--heading)">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Container>
  );
}
