import { cn } from "@/lib/utils";
import { iconRegistry, type IconName } from "./registry";

interface IconProps {
  name: IconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export function Icon({ name, className, size = 20, strokeWidth = 1.75 }: IconProps) {
  const Glyph = iconRegistry[name];
  return (
    <Glyph size={`${size / 16}rem`} strokeWidth={strokeWidth} className={cn("shrink-0", className)} aria-hidden />
  );
}
