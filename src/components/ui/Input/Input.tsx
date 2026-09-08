import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

// prev: "... px-4 text-sm text-(--heading) ..." — iOS Safari zooms the page when a
// focused field is under 16px, so the shared field size is now text-base.
export const fieldClasses =
  "w-full rounded-lg border border-(--border) bg-(--card) px-4 text-base text-(--heading) placeholder:text-(--text-muted) focus:border-(--accent) focus:outline-none";

export function Input({ label, error, className, id, ...rest }: InputProps) {
  return (
    <div className="w-full">
      {label ? (
        /* prev: className="mb-1.5 block text-xs font-medium text-(--text)" */
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-(--text)">
          {label}
        </label>
      ) : null}
      <input id={id} className={cn(fieldClasses, "h-11", className)} {...rest} />
      {error ? (
        /* prev: className="mt-1.5 text-xs text-red-500" — size only; colour unchanged. */
        <p role="alert" className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
