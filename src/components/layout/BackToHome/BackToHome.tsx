"use client";

import { usePathname } from "next/navigation";
import { Button, Icon } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * "Back to Home" control.
 *
 * Sits INSIDE each page's hero, above the title, so it reads as part of the
 * hero rather than a strip pushing the hero down the page. Renders nothing on
 * "/" — a link to the page you are already on is noise.
 *
 * PREVIOUS PLACEMENT: mounted once in PageShell, directly above {children},
 * which put it in its own band on top of the hero.
 */
export function BackToHome({ className }: { className?: string }) {
  const pathname = usePathname();

  if (pathname === ROUTES.home) return null;

  return (
    <Button
      href={ROUTES.home}
      variant="outline"
      size="sm"
      className={cn("mb-5", className)}
      iconLeft={<Icon name="chevron-left" size={16} />}
    >
      Back to Home
    </Button>
  );
}
