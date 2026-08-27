"use client";

import { usePathname } from "next/navigation";
import { aboutContent } from "@/content/about";
import { ROUTES } from "@/lib/constants";
import { Footer } from "./Footer";

/** Contact Us gets the expanded footer; About Us carries its own legal note. */
export function FooterAuto() {
  const pathname = usePathname();

  if (pathname === ROUTES.contact) return <Footer variant="full" />;
  if (pathname === ROUTES.about) return <Footer note={aboutContent.footerNote} />;
  return <Footer />;
}
