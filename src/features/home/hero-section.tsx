"use client";

import Link from "next/link";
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

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-10 px-4 sm:px-6 lg:px-8">
        <div className="my-auto max-w-3xl pt-4 sm:pt-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F3F0E8]/90 sm:text-sm">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.heading}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F3F0E8]/90 sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link
              href="/properties"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#B77956] px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#a36846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{t.hero.exploreCta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              href="/ai-valuation"
              className="inline-flex h-11 items-center justify-center rounded-sm border border-white/45 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
