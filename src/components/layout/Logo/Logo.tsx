import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const alt = `${siteConfig.name} — ${siteConfig.tagline}`;

/**
 * The pack ships one opaque, vertically stacked logo crop. The pieces were
 * separated out of it — mark, "POLARIS" wordmark, tagline — so the navbar can
 * set them in the wide arrangement the mockup uses, while the footer keeps the
 * original stacked lockup.
 */
function Part({
  name,
  height,
  className,
}: {
  name: "mark" | "word";
  height: number;
  className?: string;
}) {
  const box = { mark: [387, 144], word: [387, 90] }[name];

  return (
    <>
      <Image
        src={`/logo/polaris_${name}_light.png`}
        alt=""
        width={box[0]}
        height={box[1]}
        priority
        style={{ height }}
        className={cn("w-auto dark:hidden", className)}
      />
      <Image
        src={`/logo/polaris_${name}_dark.png`}
        alt=""
        width={box[0]}
        height={box[1]}
        priority
        style={{ height }}
        className={cn("hidden w-auto dark:block", className)}
      />
    </>
  );
}

export function Logo({
  variant = "stacked",
  height = 40,
  width = 150,
  className,
}: {
  variant?: "stacked" | "inline";
  /** Mark height for the inline variant. */
  height?: number;
  /** Overall width for the stacked variant. */
  width?: number;
  className?: string;
}) {
  if (variant === "inline") {
    return (
      <Link
        href="/"
        aria-label={`${siteConfig.name} home`}
        className={cn("inline-flex shrink-0 items-center gap-2.5", className)}
      >
        <span className="sr-only">{alt}</span>
        <Part name="mark" height={height} />
        <span className="flex flex-col gap-0.5">
          <Part name="word" height={height * 0.52} />
          {/* Set as text: the pack's tagline crop is ~10px tall and blurs when scaled. */}
          <span className="text-[8px] font-medium tracking-[0.16em] text-(--heading) italic">
            {siteConfig.tagline.toUpperCase()}
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src="/logo/polaris_logo_light.png"
        alt={alt}
        width={129}
        height={112}
        style={{ width }}
        className="h-auto dark:hidden"
      />
      <Image
        src="/logo/polaris_logo_dark.png"
        alt=""
        width={129}
        height={112}
        style={{ width }}
        className="hidden h-auto dark:block"
      />
    </Link>
  );
}
