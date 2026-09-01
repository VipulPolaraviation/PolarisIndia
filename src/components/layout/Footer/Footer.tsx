import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Divider, DotGrid, Icon } from "@/components/ui";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/**
 * One footer for every page, and the single canonical place the phone, address
 * and email appear as site chrome.
 *
 * It used to have a "simple" variant, with a separate contact strip repeated at
 * the bottom of most pages and a contact bar on Scheduled Operators — the same
 * three details three times on one screen. Those are gone; pages now close with
 * a call to action and let the footer carry the details.
 */
export function Footer({ note }: { note?: string }) {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-(--border) bg-(--page-alt) px-5 py-12 sm:px-8">
      <DotGrid corner="top-right" size="size-28" />

      <div className="mx-auto grid max-w-295 gap-10 lg:grid-cols-[1.1fr_1fr_1.2fr]">
        <div className="space-y-4">
          <Logo width={150} />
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
                <Link href={item.href} className="text-(--text) transition-colors hover:text-(--accent)">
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
              <a href={`tel:${siteConfig.phoneHref}`} className="transition-colors hover:text-(--accent)">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="location" size={16} className="mt-0.5 text-(--accent)" />
              <span>
                {siteConfig.address.line1} {siteConfig.address.line2} {siteConfig.address.line3}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Icon name="mail" size={16} className="mt-0.5 text-(--accent)" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="break-all transition-colors hover:text-(--accent)"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Divider className="mx-auto my-8 max-w-295" />

      <div className="mx-auto max-w-295 space-y-1.5 text-center text-[13px] text-(--text-muted)">
        <p>
          Copyright © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights reserved.
        </p>
        <p>{note ?? siteConfig.legalLine}</p>
      </div>
    </footer>
  );
}
