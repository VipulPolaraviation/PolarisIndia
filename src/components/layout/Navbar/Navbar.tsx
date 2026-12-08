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
 * sheet's offset. The logo scales from 40px on phones to 48px on desktops.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--border) bg-(--page)/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 w-full min-w-0 items-center gap-2 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8 xl:px-10 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px]">
        <Logo variant="inline" height={48} />

        <NavRow className="hidden min-w-0 flex-1 lg:flex" />

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
