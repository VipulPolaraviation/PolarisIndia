import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Divider, DotGrid, Icon } from "@/components/ui";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

function LegalLines({ note }: { note?: string }) {
  return (
    <div className="space-y-1.5 text-[13px] text-(--text-muted)">
      <p>
        Copyright © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights reserved.
      </p>
      <p>{note ?? siteConfig.legalLine}</p>
    </div>
  );
}

/**
 * "simple" is the logo + copyright strip used on most pages.
 * "full" adds the quick links and contact columns seen on Contact Us.
 */
export function Footer({
  variant = "simple",
  note,
}: {
  variant?: "simple" | "full";
  /** Replaces the default second legal line (About Us uses its own wording). */
  note?: string;
}) {
  if (variant === "full") {
    return (
      <footer className="relative mt-16 overflow-hidden border-t border-(--border) bg-(--page-alt) px-5 py-12 sm:px-8">
        <DotGrid corner="top-right" size="size-28" />
        <div className="mx-auto grid max-w-295 gap-10 lg:grid-cols-[1.1fr_1fr_1.2fr]">
          <div className="space-y-4">
            <Logo width={132} />
            <p className="max-w-xs text-[13px] leading-relaxed text-(--text)">
              Delivering expert consultancy services for DGCA compliance, safe operations, and
              aviation excellence.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px]">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-(--text) hover:text-(--accent)">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Contact Information</h3>
            <ul className="space-y-3 text-[13px] text-(--text)">
              <li className="flex gap-2.5">
                <Icon name="phone" size={16} className="mt-0.5 text-(--accent)" />
                <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>
              </li>
              <li className="flex gap-2.5">
                <Icon name="location" size={16} className="mt-0.5 text-(--accent)" />
                <span>
                  {siteConfig.address.line1} {siteConfig.address.line2} {siteConfig.address.line3}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Icon name="mail" size={16} className="mt-0.5 text-(--accent)" />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <Divider className="mx-auto my-8 max-w-295" />
        <div className="mx-auto max-w-295 text-center">
          <LegalLines note={note} />
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-(--border) px-5 py-8 sm:px-8">
      <DotGrid corner="bottom-right" size="size-24" />
      <div className="mx-auto flex max-w-295 flex-col gap-5 sm:flex-row sm:items-center">
        <Logo width={140} />
        <Divider orientation="vertical" className="hidden h-12 sm:block" />
        <LegalLines note={note} />
      </div>
    </footer>
  );
}
