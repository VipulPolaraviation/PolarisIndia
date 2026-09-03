"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { mainNav, secondaryNav } from "@/config/navigation";
import { useScrollLock } from "@/hooks";
import { NavLink } from "./NavLink";

/** Hamburger + sheet for screens too narrow for the chip row. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  useScrollLock(open);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-lg border border-(--border) bg-(--card) text-(--heading) transition-colors hover:border-(--accent)/40 hover:text-(--accent)"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 top-18 bottom-0 z-40 bg-(--heading)/30 backdrop-blur-sm sm:top-20"
          />
          <nav
            aria-label="Main"
            className="fixed inset-x-0 top-18 z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-b border-(--border) bg-(--page) px-3 py-3 shadow-float motion-safe:animate-[sheet_240ms_cubic-bezier(0.22,1,0.36,1)] sm:top-20 sm:max-h-[75dvh] sm:px-4"
          >
            <div className="flex flex-col gap-0.5">
              {[...mainNav, ...secondaryNav].map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  variant="row"
                  onNavigate={() => setOpen(false)}
                />
              ))}
            </div>
          </nav>
        </>
      ) : null}
    </div>
  );
}
