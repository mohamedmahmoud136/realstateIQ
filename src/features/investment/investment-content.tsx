"use client";

import Image from "next/image";
import styles from "@/components/layout/page-hero.module.css";
import { pageWidth } from "@/components/layout/page-width";
import listings from "@/components/layout/featured-listings.module.css";
import { useState } from "react";
import { ArrowRight, ChartNoAxesColumnIncreasing, Layers, ShieldCheck, TrendingUp } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { investmentCopy } from "@/lib/i18n/investment";
import { sampleInvestments } from "./data/sample-investments";
import { InvestmentCard } from "./investment-card";
import { MarketInsights } from "./market-insights";

const icons = [ChartNoAxesColumnIncreasing, Layers, TrendingUp, ShieldCheck];

export function InvestmentContent() {
  const { language } = useLanguage();
  const t = investmentCopy[language];
  const [all, setAll] = useState(false);

  return (
    <>
      <section className={styles.hero} data-enter="">
        <div className={styles.river}>
          <Image src="/images/assiut-hero-1.webp" alt="" fill preload
            sizes="(min-width: 768px) 64vw, 100vw" className="object-cover object-[center_48%]" />
        </div>
        <div className={`${pageWidth} pt-9 pb-40 sm:pb-48 md:py-10`}>
          <h1 className="max-w-[22ch] font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:max-w-[50%] lg:text-[2.65rem] xl:text-[3.25rem] rtl:leading-snug rtl:tracking-normal">{t.title}</h1>
          <p className="mt-4 max-w-[50ch] leading-relaxed text-pretty text-[var(--color-limestone)] md:w-[47%] lg:text-lg rtl:leading-loose">{t.intro}</p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-medium sm:max-w-md md:w-1/2 lg:text-base">
            {icons.map((Icon, i) => (
              <li key={i} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-[#ffc994]" />
                {t.benefits[i]}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className={`${pageWidth} py-8`}>
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-4 font-serif text-2xl font-bold tracking-tight sm:text-3xl sm:after:h-0.5 sm:after:w-20 sm:after:bg-[var(--color-terracotta)]">
                {all ? t.all : t.featured}
              </h2>
              <p className="mt-2 text-sm leading-relaxed">
                <strong className="me-2 text-[#93411a] dark:text-[#ffc994]">{t.demo}</strong>{t.note}
              </p>
            </div>
            <button type="button" aria-controls="investments" aria-expanded={all} onClick={() => setAll(!all)}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-[#b77956]/60 bg-white/50 px-4 text-sm font-semibold text-[#903c14] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 shadow-sm hover:bg-white focus-visible:outline-offset-4 dark:bg-white/5 dark:text-[#ffc994]">
              {all ? t.collapse : t.expand}<ArrowRight aria-hidden="true" size={18} className="rtl:rotate-180" />
            </button>
          </div>
          <div id="investments" className={`grid gap-5 md:grid-cols-2 xl:gap-6 ${all ? "" : listings.featured + " lg:grid-cols-3"}`}>
            {sampleInvestments.map((property, index) => (
              <InvestmentCard key={property.id} property={property} hidden={!all && index >= 3} />
            ))}
          </div>
        </section>
        <MarketInsights />
      </div>
    </>
  );
}
