import { useState } from "react";
import { BookOpen, Calculator, ChartColumnIncreasing, Download, House, Info, Maximize2, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SAMPLE_PROPERTIES } from "@/features/properties/data/sample-properties";
import { valuationCopy } from "@/lib/i18n/valuation";
import { sampleRates } from "./data/sample-valuation";
import type { PropertyInput } from "./valuation-form";

export function ValuationResult({ input }: { input: PropertyInput }) {
  const { language } = useLanguage();
  const t = valuationCopy[language];
  const [compare, setCompare] = useState(false);
  const number = new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en", { maximumFractionDigits: 2 });
  const { low, high } = sampleRates;
  const mid = (low + high) / 2;
  const range = (factor: number) => number.format(low * factor) + " – " + number.format(high * factor);
  const metrics = [
    number.format(input.area) + " " + t.unit,
    number.format(mid),
    number.format(mid * input.area),
  ];
  const report = [
    "EstateIQ · " + t.demo, t.labels.area + " " + metrics[0],
    t.rate + " " + t.currency + " " + range(1),
    t.result + " " + t.currency + " " + range(input.area), t.explanation,
  ].join("\n");
  const listings = SAMPLE_PROPERTIES.filter(p => p.purpose === "buy" && p.propertyType === input.propertyType)
    .sort((a, b) => Math.abs(a.areaSqm - input.area) - Math.abs(b.areaSqm - input.area));
  const action = "flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#a44312] px-3 text-sm font-semibold transition hover:bg-[#b77956]/10 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline-offset-4 dark:border-[#ffc994]";

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-start gap-4">
        <span className="hidden size-14 shrink-0 place-items-center rounded-full bg-[#ffdfbb] text-[#9b4117] sm:grid">
          <House aria-hidden="true" size={32} />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-semibold">{t.result} <span className="ms-1 font-sans text-xs tracking-wider text-[#943b10] dark:text-[#ffc994]">{t.demo}</span></h2>
          <p className="mt-3 text-[clamp(1.18rem,2.1vw,1.875rem)] leading-tight font-bold tracking-tight text-[#155338] tabular-nums dark:text-[#bcf5cb]">
            {t.currency} <bdi dir="ltr">{range(input.area)}</bdi>
          </p>
          <p className="mt-3">{t.rate} <strong className="inline-block">{t.currency} <bdi dir="ltr">{range(1)}</bdi></strong></p>
        </div>
      </div>
      <div className="border-t border-current/15 pt-4">
        <h3 className="flex items-center gap-2 font-bold"><Info aria-hidden="true" size={20} />{t.insights}</h3>
        <dl className="mt-4 grid grid-cols-3 divide-x divide-current/15 text-center">
          {[Maximize2, ChartColumnIncreasing, Calculator].map((Icon, i) => (
            <div className="flex min-w-0 flex-col-reverse justify-end gap-1 px-1" key={i}>
              <dt className="text-xs sm:text-sm">{t.metrics[i]}</dt>
              <dd className="text-sm font-semibold tabular-nums wrap-anywhere sm:text-base xl:text-lg">
                <Icon aria-hidden="true" className="mx-auto mb-2 text-[var(--color-terracotta)]" />
                {metrics[i]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="flex gap-3 rounded-lg border border-green-800/15 bg-[#e7f1da] p-4 text-sm leading-relaxed text-[#214531]">
        <Sparkles className="shrink-0" aria-hidden="true" />{t.explanation}
      </p>
      <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
        <button type="button" className={action} aria-expanded={compare} aria-controls="sample-comparison" onClick={() => setCompare(!compare)}>
          <BookOpen size={19} aria-hidden="true" />{compare ? t.close : t.compare}
        </button>
        <a className={action} href={"data:text/plain;charset=utf-8," + encodeURIComponent(report)} download="estateiq-demo.txt">
          <Download size={19} aria-hidden="true" />{t.download}
        </a>
      </div>
      <div id="sample-comparison" hidden={!compare}>
        <h3 className="font-semibold">{t.similar}</h3>
        {listings.length === 0 && <p>{t.empty}</p>}
        <ul className="divide-y divide-current/10">
          {listings.map(item => (
            <li key={item.id} className="py-2 text-sm">
              {item.title[language]} · {number.format(item.areaSqm)} {t.unit} · {t.currency} {number.format(item.priceEgp)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
