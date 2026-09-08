import type { TextareaHTMLAttributes } from "react";
import { fieldClasses } from "@/components/ui/Input/Input";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, id, ...rest }: TextareaProps) {
  return (
    <div className="w-full">
      {label ? (
        /* prev: className="mb-1.5 block text-xs font-medium text-(--text)" */
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-(--text)">
          {label}
        </label>
      ) : null}
      <textarea id={id} className={cn(fieldClasses, "resize-y py-3", className)} {...rest} />
      {error ? (
        /* prev: className="mt-1.5 text-xs text-red-500" — size only; colour unchanged. */
        <p role="alert" className="mt-1.5 text-sm text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}
