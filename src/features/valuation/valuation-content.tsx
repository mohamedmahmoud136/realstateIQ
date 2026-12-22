"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChartColumnIncreasing, Cpu, FileText, Zap } from "lucide-react";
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
      <section className="relative isolate overflow-hidden bg-[#102f29] text-white">
        <div className="absolute inset-y-0 end-0 -z-10 w-full md:w-2/3">
          <Image src="/images/assiut-hero-1.webp" alt="" fill preload
            sizes="(min-width: 768px) 67vw, 100vw" className="object-cover object-[center_43%]" />
          <div className="absolute inset-0 bg-[#102f29]/85 lg:bg-transparent lg:bg-linear-to-r lg:from-[#102f29] lg:via-[#102f29]/95 lg:via-30% lg:to-transparent lg:to-80% rtl:lg:bg-linear-to-l" />
        </div>
        <div className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6 lg:px-10">
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl xl:text-[42px]">{t.title}</h1>
          <p className="mt-3 max-w-xl leading-relaxed text-[var(--color-limestone)] sm:text-lg">{t.intro}</p>
          <ul className="mt-7 flex flex-wrap gap-4 text-sm font-semibold sm:gap-8 sm:text-base">
            {[Cpu, ChartColumnIncreasing, Zap].map((Icon, i) => (
              <li key={i} className="flex max-w-40 items-center gap-3">
                <Icon aria-hidden="true" className="size-7 shrink-0 text-[#ffc994]" />{t.features[i]}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.12fr_1fr]">
          <ValuationForm onEdit={() => setResult(null)} onCalculate={calculate} />
          <section ref={panel} tabIndex={-1} aria-label={t.result}
            className="min-w-0 scroll-mt-36 rounded-2xl border border-[#b77956]/20 bg-[#fff3e5] p-5 shadow-sm focus-visible:outline-offset-2 sm:p-7 dark:bg-white/5">
            <p role="status" className={result ? "sr-only" : "font-semibold"}>
              {result ? (revision > 0 ? t.updated : "") : t.changed}
            </p>
            {result && <ValuationResult key={revision} input={result} />}
          </section>
        </div>
        <section className="mt-6 flex flex-col gap-6 rounded-2xl bg-white/60 p-6 shadow-sm lg:flex-row lg:items-center lg:gap-10 dark:bg-white/10">
          <h2 className="text-xl font-bold after:mt-3 after:block after:h-0.5 after:w-16 after:bg-[var(--color-terracotta)] xl:text-2xl">{t.how}</h2>
          <ol className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
            {[FileText, Cpu, ChartColumnIncreasing].map((Icon, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold xl:text-base">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#ffdfbb] text-[#763411]">{i + 1}</span>
                  <Icon aria-hidden="true" className="size-8 shrink-0 text-[var(--color-terracotta)]" />
                  <span className="sm:max-w-40">{t.steps[i]}</span>
                {i < 2 && <ArrowRight aria-hidden="true" className="hidden shrink-0 text-[var(--color-terracotta)] lg:block rtl:rotate-180" />}
                </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
