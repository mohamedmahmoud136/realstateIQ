"use client";

import * as React from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 5000;

export function HeroSlideshow() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);

  const slides = React.useMemo(
    () => [
      { src: "/images/assiut-hero-1.webp", alt: t.hero.slideAlt1 },
      { src: "/images/assiut-hero-2.webp", alt: t.hero.slideAlt2 },
    ],
    [t.hero.slideAlt1, t.hero.slideAlt2]
  );

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, slides.length]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#263B35]"
      aria-hidden="true"
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.src}
            className={cn(
              "absolute inset-0",
              !prefersReducedMotion && "transition-opacity duration-1000 ease-in-out",
              isActive ? "opacity-100" : "opacity-0"
            )}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              unoptimized
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        );
      })}

      {/* Subtle architectural dark overlay for text readability */}
      <div className="absolute inset-0 bg-[#102821]/65 md:bg-transparent md:bg-linear-to-r md:from-[#102821]/95 md:via-[#102821]/65 md:to-[#102821]/25 rtl:md:bg-linear-to-l" />
    </div>
  );
}
