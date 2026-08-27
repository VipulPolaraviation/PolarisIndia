import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const fieldClasses =
  "w-full rounded-lg border border-(--border) bg-(--card) px-4 text-sm text-(--heading) placeholder:text-(--text-muted) focus:border-(--accent) focus:outline-none";

export function Input({ label, error, className, id, ...rest }: InputProps) {
  return (
    <div className="w-full">
      {label ? (
        <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-(--text)">
          {label}
        </label>
      ) : null}
      <input id={id} className={cn(fieldClasses, "h-11", className)} {...rest} />
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
