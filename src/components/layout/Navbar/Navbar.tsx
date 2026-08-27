import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileNav } from "./MobileNav";
import { NavRow } from "./NavRow";

/**
 * Sticky masthead: logo against the left gutter, the scrollable nav row in the
 * middle, theme toggle and mobile trigger on the right.
 *
 * Height is fixed at 80px on purpose. An earlier version shrank the bar on
 * scroll, which animated a sticky element's height on every scroll event,
 * forced the whole header to be a client component, and desynced the mobile
 * sheet's offset. The logo is 44px, keeping the 55% logo-to-bar ratio measured
 * off the supplied navbar mockups (nsop.png, cpl_atpl.png).
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--border) bg-(--page)/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full items-center gap-4 pr-4 pl-5 sm:pr-6 sm:pl-6 lg:gap-6 lg:pl-8 xl:pl-10 2xl:max-w-[1800px]">
        <Logo variant="inline" height={44} />

        <NavRow className="hidden min-w-0 flex-1 lg:flex" />

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
