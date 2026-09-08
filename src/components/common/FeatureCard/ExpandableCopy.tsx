"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Shows the first paragraph and reveals the rest on demand.
 *
 * The full text is always in the DOM — only its height is clipped — so it is
 * present for search engines and for anyone reading with assistive tech that
 * ignores the toggle.
 */
export function ExpandableCopy({
  paragraphs,
  className,
  label = "Read more",
  collapsedLabel = "Show less",
}: {
  paragraphs: string[];
  className?: string;
  label?: string;
  collapsedLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  const [lead, ...rest] = paragraphs;

  return (
    <div className={cn("flex flex-1 flex-col", className)}>
      {/* prev: className="text-[13px] leading-relaxed text-(--text)" */}
      <p className="text-base leading-relaxed text-(--text)">{lead}</p>

      {rest.length > 0 ? (
        <>
          <div
            id={id}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="space-y-3 overflow-hidden">
              {rest.map((paragraph) => (
                /* prev: className="text-[13px] leading-relaxed text-(--text)" */
                <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-(--text)">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={id}
            /* prev: "... gap-1.5 text-[12px] font-semibold ..." — a control this small
               was the least legible thing on the card. */
            className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-(--accent) transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
          >
            {open ? collapsedLabel : label}
            <Icon
              name="chevron-right"
              size={13}
              className={cn(
                "transition-transform duration-300 motion-reduce:transition-none",
                open ? "-rotate-90" : "rotate-90",
              )}
            />
          </button>
        </>
      ) : null}
    </div>
  );
}
