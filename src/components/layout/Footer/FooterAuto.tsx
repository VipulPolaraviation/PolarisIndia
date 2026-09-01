"use client";

import { usePathname } from "next/navigation";
import { aboutContent } from "@/content/about";
import { ROUTES } from "@/lib/constants";
import { Footer } from "./Footer";

/** One footer everywhere; About Us just carries its own legal note. */
export function FooterAuto() {
  const pathname = usePathname();
  return <Footer note={pathname === ROUTES.about ? aboutContent.footerNote : undefined} />;
}
