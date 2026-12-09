import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileNav } from "./MobileNav";
import { NavRow } from "./NavRow";

/**
 * Sticky masthead: logo against the left gutter, the scrollable nav row in the
 * middle, theme toggle and mobile trigger on the right.
 *
 * The bar keeps a stable height while scrolling. Its backdrop blur lives on
 * a pseudo-element so the fixed mobile menu can cover the viewport.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--border) before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-(--page)/90 before:backdrop-blur-md">
      <div className="masthead-inner mx-auto flex h-18 w-full min-w-0 items-center gap-2 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8 xl:px-10 2xl:max-w-(--wide-content)">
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
