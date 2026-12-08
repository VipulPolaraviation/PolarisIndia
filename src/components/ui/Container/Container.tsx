import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends Omit<ComponentPropsWithoutRef<"div">, "children" | "className"> {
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
  ...rest
}: ContainerProps) {
  return (
    <Tag
      {...rest}
      className={cn(
        "mx-auto w-full min-w-0 px-5 sm:px-8 2xl:px-10",
        width === "wide" ? "max-w-295 2xl:max-w-[1500px] min-[1920px]:max-w-[1800px]" : "max-w-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
