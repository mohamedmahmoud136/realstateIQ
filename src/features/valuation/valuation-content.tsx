"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "@/components/layout/page-hero.module.css";
import { pageWidth } from "@/components/layout/page-width";
import { ChartColumnIncreasing, Cpu, Zap } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { valuationCopy } from "@/lib/i18n/valuation";
import { exampleProperty } from "./data/sample-valuation";
import { ValuationForm, type PropertyInput } from "./valuation-form";
import { ValuationResult } from "./valuation-result";

export function ValuationContent() {
  const { language } = useLanguage();
  const t = valuationCopy[language];
  const [result, setResult] = useState<PropertyInput | null>(exampleProperty);
  const [revision, setRevision] = useState(0);
  const panel = useRef<HTMLElement>(null);

  function calculate(input: PropertyInput) {
    setResult(input);
    setRevision(n => n + 1);
    requestAnimationFrame(() => panel.current?.focus());
  }

  return (
    <>
      <section className={styles.hero} data-enter="">
        <div className={styles.river}>
          <Image src="/images/assiut-hero-1.webp" alt="" fill preload
            sizes="(min-width: 768px) 64vw, 100vw" className="object-cover object-[center_48%]" />
        </div>
        <div className={`${pageWidth} pt-9 pb-40 sm:pb-48 md:py-10`}>
          <h1 className="max-w-[20ch] font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:max-w-[50%] lg:text-5xl xl:text-[3.5rem] rtl:leading-snug rtl:tracking-normal">{t.title}</h1>
          <p className="mt-4 max-w-[50ch] leading-relaxed text-pretty text-[var(--color-limestone)] md:w-[47%] lg:text-lg rtl:leading-loose">{t.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-4 text-sm font-medium md:max-w-[52%] lg:gap-6">
            {[Cpu, ChartColumnIncreasing, Zap].map((Icon, i) => (
              <li key={i} className="flex max-w-32 items-center gap-2">
                <Icon aria-hidden="true" className="size-6 shrink-0 text-[#ffc994]" />{t.features[i]}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className={`${pageWidth} py-8`}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
          <ValuationForm onEdit={() => setResult(null)} onCalculate={calculate} />
          <section ref={panel} tabIndex={-1} aria-label={t.result}
            className="min-w-0 scroll-mt-36 rounded-2xl border border-[#b77956]/20 bg-[#fff3e5] p-5 shadow-sm focus-visible:outline-offset-2 sm:p-7 dark:bg-white/5">
            <p role="status" className={result ? "sr-only" : "font-semibold"}>
              {result ? (revision > 0 ? t.updated : "") : t.changed}
            </p>
            {result && <ValuationResult key={revision} input={result} />}
          </section>
        </div>
      </div>
    </>
  );
}
