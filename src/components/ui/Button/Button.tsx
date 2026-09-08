import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "soft";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) motion-reduce:transition-none motion-reduce:active:scale-100";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-(--accent) text-white shadow-card hover:bg-brand-700 hover:shadow-float",
  outline:
    "border border-(--accent)/35 bg-(--card) text-(--accent) hover:bg-(--tint)",
  soft: "bg-(--tint) text-(--accent) hover:bg-(--accent) hover:text-white",
  ghost: "text-(--accent) hover:bg-(--tint)",
};

const sizes: Record<ButtonSize, string> = {
  // prev: sm: "h-9 px-3.5 text-[13px]",  (text-[13px] rendered identically to text-sm)
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  iconLeft?: ReactNode;
  /** Trailing icon slot, e.g. the arrow on "learn more". */
  iconRight?: ReactNode;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkButtonProps = BaseProps & { href: string };

/** Renders a <button> or a next/link with one shared API. */
export function Button(props: ButtonProps | LinkButtonProps) {
  const { children, className, iconLeft, iconRight, variant = "primary", size = "md" } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {iconLeft}
      <span>{children}</span>
      {iconRight ? (
        <span className="inline-flex transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0">
          {iconRight}
        </span>
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  const {
    children: _children,
    className: _className,
    iconLeft: _iconLeft,
    iconRight: _iconRight,
    variant: _variant,
    size: _size,
    ...rest
  } = props as ButtonProps;

  return (
    <button {...rest} className={classes}>
      {content}
    </button>
  );
}
