"use client";

import Image from "next/image";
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
      <section className="relative isolate overflow-hidden bg-[#102f29] text-white">
        <div className="absolute inset-y-0 end-0 -z-10 w-full md:w-2/3">
          <Image src="/images/assiut-hero-1.webp" alt="" fill preload
            sizes="(min-width: 768px) 67vw, 100vw" className="object-cover object-[center_43%]" />
          <div className="absolute inset-0 bg-[#102f29]/85 lg:bg-transparent lg:bg-linear-to-r lg:from-[#102f29] lg:via-[#102f29]/95 lg:via-30% lg:to-transparent lg:to-80% rtl:lg:bg-linear-to-l" />
        </div>
        <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-10">
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl xl:text-[42px]">{t.title}</h1>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--color-limestone)] sm:text-lg">{t.intro}</p>
          <ul className="mt-7 grid max-w-fit grid-cols-2 gap-4 text-sm font-semibold sm:flex sm:flex-wrap lg:gap-7 xl:text-base">
            {icons.map((Icon, i) => (
              <li key={i} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-[#ffc994]" />
                {t.benefits[i]}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-10">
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
              className="flex min-h-11 items-center gap-2 rounded-lg border border-[#b77956]/60 bg-white/50 px-4 text-sm font-semibold text-[#903c14] shadow-sm hover:bg-white focus-visible:outline-offset-4 dark:bg-white/5 dark:text-[#ffc994]">
              {all ? t.collapse : t.expand}<ArrowRight aria-hidden="true" size={18} className="rtl:rotate-180" />
            </button>
          </div>
          <div id="investments" className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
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
