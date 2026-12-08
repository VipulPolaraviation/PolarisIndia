import Link from "next/link";
// prev: import { Logo } from "@/components/layout/Logo";  — footer lockup removed.
import { Divider, DotGrid, Icon } from "@/components/ui";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "./SocialLinks";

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
    <footer className="relative mt-12 overflow-hidden border-t border-(--border) bg-(--page-alt) px-5 py-10 sm:mt-16 sm:px-8 sm:py-12">
      <DotGrid corner="top-right" size="size-28" />

      {/* prev: "... gap-9 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.2fr] ..." — those
          track widths were sized around the lockup that used to sit in column one.
          With only the blurb left there, column one was mostly empty space.
          Columns are even now, top-aligned, with a wider gutter. */}
      <div className="mx-auto grid max-w-295 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:items-start 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px]">
        <div className="space-y-4">
          {/* PREVIOUS — the lockup (arrow mark + " Polaris Aviation " wordmark +
              "FORWARD, ALWAYS." tagline), removed on request. Restore with:
              <Logo width={250} />
              The same lockup still appears in the navbar. */}
          {/* prev: className="max-w-xs text-[13px] leading-relaxed text-(--text)" */}
          {/* prev: className="max-w-xs text-sm leading-relaxed text-(--text)" — bumped
              a step: it is the whole of column one now, not a caption under a logo. */}
          <p className="max-w-[34ch] text-base leading-relaxed text-(--text)">
            Delivering expert consultancy services for DGCA compliance, safe operations, and
            aviation excellence.
          </p>

          {/* Sits in column one, under the blurb: that column was carrying a
              single paragraph and the most empty space of the three. */}
          <SocialLinks />
        </div>

        <div>
          {/* prev: <h3 className="mb-4 text-sm font-semibold"> — column headings now
              sit one step above the links they label. */}
          <h3 className="text-base font-semibold">Quick Links</h3>
          {/* prev: the heading carried mb-4 and no rule. This is the same
              .short-rule every section heading on the site uses. */}
          <span className="short-rule mt-3 mb-5 h-0.5 w-8" />
          {/* prev: className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px]" */}
          {/* prev: gap-x-6 gap-y-2.5 — rows sat too close to read as two columns. */}
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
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
          {/* prev: <h3 className="mb-4 text-sm font-semibold"> */}
          <h3 className="text-base font-semibold">Contact Information</h3>
          {/* prev: the heading carried mb-4 and no rule. This is the same
              .short-rule every section heading on the site uses. */}
          <span className="short-rule mt-3 mb-5 h-0.5 w-8" />
          {/* prev: className="space-y-3 text-[13px] text-(--text)" */}
          {/* prev: space-y-3 — the address wraps to two lines, so the rows needed
              more separation than that. */}
          <ul className="space-y-4 text-sm text-(--text)">
            <li className="flex gap-2.5">
              <Icon name="phone" size={16} className="mt-0.5 text-(--accent)" />
              <a href={"tel:" + siteConfig.phoneHref} className="transition-colors hover:text-(--accent)">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="location" size={16} className="mt-0.5 text-(--accent)" />
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-(--accent)"
                aria-label="Open the  Polaris Aviation office location in Google Maps"
              >
                {siteConfig.address.line1} {siteConfig.address.line2} {siteConfig.address.line3}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Icon name="mail" size={16} className="mt-0.5 text-(--accent)" />
              <a
                href={"mailto:" + siteConfig.email}
                className="break-all transition-colors hover:text-(--accent)"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* prev: my-8 — evened up now that the columns above are taller. */}
      <Divider className="mx-auto mt-10 mb-7 max-w-295 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px]" />

      {/* prev: className="mx-auto max-w-295 space-y-1.5 text-center text-[13px] text-(--text-muted) 2xl:max-w-7xl" */}
      {/* prev: "... space-y-1.5 text-center text-sm ..." — legal fine print reading
          at the same size as the nav links above it. Dropped a step. */}
      <div className="mx-auto max-w-295 space-y-1 text-center text-xs leading-relaxed text-(--text-muted) 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px]">
        <p>
          Copyright © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights reserved.
        </p>
        <p>{note ?? siteConfig.legalLine}</p>
      </div>
    </footer>
  );
}
