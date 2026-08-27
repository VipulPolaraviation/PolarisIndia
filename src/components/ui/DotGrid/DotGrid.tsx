import { cn } from "@/lib/utils";

type Corner = "top-right" | "bottom-right" | "bottom-left" | "top-left";

const corners: Record<Corner, string> = {
  "top-right": "top-5 right-5",
  "bottom-right": "bottom-5 right-5",
  "bottom-left": "bottom-5 left-5",
  "top-left": "top-5 left-5",
};

/** Decorative dotted square used in card corners and the footer. */
export function DotGrid({
  corner = "top-right",
  className,
  size = "size-24",
}: {
  corner?: Corner;
  className?: string;
  size?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("dot-grid pointer-events-none absolute opacity-70", corners[corner], size, className)}
    />
  );
}
