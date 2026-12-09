"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks";
import { cn } from "@/lib/utils";
import type { HeroImageItem } from "@/config/hero-images";

export function HeroCarousel({
  images,
  sizes,
  className,
  imageClassName,
  intervalMs = 5000,
}: {
  images: readonly HeroImageItem[];
  sizes: string;
  className?: string;
  imageClassName?: string;
  intervalMs?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reducedMotion || images.length < 2) return;

    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % images.length),
      intervalMs,
    );

    return () => window.clearInterval(timer);
  }, [images.length, intervalMs, paused, reducedMotion]);

  return (
    <div
      className={cn("group/carousel relative h-full w-full overflow-hidden", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {images.map((image, index) => (
        <div
          key={image.src}
          aria-hidden={index !== active}
          className={cn(
            "hero-slide absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none",
            index === active ? "z-10 opacity-100" : "z-0 opacity-0",
          )}
        >
          <Image
            src={image.src}
            alt={index === active ? image.alt : ""}
            fill
            priority={index === 0}
            sizes={sizes}
            className={cn("object-cover", imageClassName)}
          />
        </div>
      ))}

      {images.length > 1 ? (
        <div className="absolute right-4 bottom-4 z-20 flex items-center gap-2 rounded-full bg-black/35 px-2.5 py-2 backdrop-blur-sm">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show hero image ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              className={cn(
                "h-2 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none",
                index === active ? "w-6 bg-white" : "w-2 bg-white/55 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

