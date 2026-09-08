import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * The official  Polaris Aviation  lockup — arrow mark, starburst and wordmark.
 *
 * Extracted from the brand PDF (docs/reference/brand/) and keyed to
 * transparency, so it sits on any background. Two variants: the light one keeps
 * the original near-black wordmark, the dark one flips the wordmark and
 * starburst to near-white while the arrow stays brand blue.
 *
 * `inline` is the wide lockup used in the navbar, sized by height so it always
 * fits the bar. `stacked` puts the tagline beneath it, for the footer.
 */
const LOCKUP = { width: 898, height: 183 } as const;
const alt = `${siteConfig.legalName}`;

function Lockup({
  height,
  responsive = false,
  className,
}: {
  height: number;
  responsive?: boolean;
  className?: string;
}) {
  const sizing = responsive ? "h-10 sm:h-11 lg:h-12" : "w-auto";

  return (
    <>
      <Image
        src="/logo/polaris_lockup_light.png"
        alt={alt}
        width={LOCKUP.width}
        height={LOCKUP.height}
        priority
        style={responsive ? undefined : { height }}
        className={cn(
          "w-auto contrast-125 saturate-125 drop-shadow-[0_1px_1px_rgb(8_18_40_/_0.12)] dark:hidden",
          sizing,
          className,
        )}
      />
      <Image
        src="/logo/polaris_lockup_dark.png"
        alt=""
        width={LOCKUP.width}
        height={LOCKUP.height}
        priority
        style={responsive ? undefined : { height }}
        className={cn(
          "hidden w-auto contrast-125 saturate-125 drop-shadow-[0_1px_1px_rgb(255_255_255_/_0.08)] dark:block",
          sizing,
          className,
        )}
      />
    </>
  );
}

export function Logo({
  variant = "stacked",
  height = 44,
  width = 190,
  className,
}: {
  variant?: "stacked" | "inline";
  /** Lockup height for the inline variant. */
  height?: number;
  /** Lockup width for the stacked variant. */
  width?: number;
  className?: string;
}) {
  if (variant === "inline") {
    return (
      <Link
        href="/"
        aria-label={`${siteConfig.name} home`}
        className={cn("inline-flex shrink-0 items-center", className)}
      >
        <Lockup height={height} responsive />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("inline-flex shrink-0 flex-col items-start gap-1.5", className)}
    >
      <Lockup height={Math.round((width / LOCKUP.width) * LOCKUP.height)} />
      <span className="pl-0.5 text-[10px] font-semibold tracking-[0.2em] text-(--text) uppercase">
        {siteConfig.tagline}
      </span>
    </Link>
  );
}
