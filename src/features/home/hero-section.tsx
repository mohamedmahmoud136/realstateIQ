"use client";

import Link from "next/link";
import styles from "@/components/layout/page-hero.module.css";
import { pageWidth } from "@/components/layout/page-width";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { HeroSlideshow } from "@/features/home/hero-slideshow";
import { QuickPropertySearch } from "@/features/home/quick-property-search";

export function HeroSection() {
  const { t, direction } = useLanguage();
  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14">
      <HeroSlideshow />

      <div className={`${pageWidth} relative z-10 flex flex-1 flex-col justify-between gap-10`}>
        <div data-enter="" className={`${styles.intro} my-auto max-w-[52rem] pt-6 sm:pt-8`}>
          <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.18em] text-[#F3F0E8] before:h-0.5 before:w-12 before:bg-[#edb48c] rtl:tracking-normal">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.85vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-balance text-white rtl:leading-snug rtl:tracking-normal">
            {t.hero.heading}
          </h1>

          <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-pretty text-[#F3F0E8] sm:text-lg rtl:leading-loose">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/properties"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#97421b] px-6 text-sm font-medium text-white shadow-sm transition motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 hover:bg-[#843912] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{t.hero.exploreCta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/ai-valuation"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/45 bg-black/20 px-6 text-sm font-medium text-white transition motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.hero.estimateCta}
            </Link>
          </div>
        </div>

        <div className="w-full pt-2">
          <QuickPropertySearch />
        </div>
      </div>
    </section>
  );
}
