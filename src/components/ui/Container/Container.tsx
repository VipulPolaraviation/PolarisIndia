import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** "wide" matches the full content column, "narrow" for prose blocks. */
  width?: "wide" | "narrow";
}

export function Container({
  children,
  className,
  as: Tag = "div",
  width = "wide",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        width === "wide" ? "max-w-295" : "max-w-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
