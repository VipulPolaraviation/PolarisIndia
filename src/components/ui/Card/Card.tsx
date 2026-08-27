import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardTone = "surface" | "alt" | "band";

interface CardProps {
  children: ReactNode;
  className?: string;
  tone?: CardTone;
  as?: ElementType;
  /** Drops the border + shadow, for cards that only need a background. */
  flat?: boolean;
  /** Adds the pointer hover lift. */
  interactive?: boolean;
}

const tones: Record<CardTone, string> = {
  surface: "bg-(--card)",
  alt: "bg-(--card-alt)",
  band: "bg-(--band)",
};

export function Card({
  children,
  className,
  tone = "surface",
  as: Tag = "div",
  flat = false,
  interactive = false,
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-card",
        tones[tone],
        !flat && "border border-(--border) shadow-card",
        interactive && "lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-6 pt-6", className)}>{children}</div>;
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("p-6", className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-6 pb-6", className)}>{children}</div>;
}
