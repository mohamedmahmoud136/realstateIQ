import { ChartNoAxesColumnIncreasing, ChartSpline } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { investmentCopy } from "@/lib/i18n/investment";
import { sampleMarket } from "./data/sample-investments";

const panel = "rounded-2xl bg-white/60 p-5 shadow-sm sm:p-6 dark:bg-white/10";
const heading = "flex flex-wrap items-center gap-2 font-serif text-xl font-semibold tracking-tight sm:text-2xl";
const ticks = [10000, 12000, 14000, 16000, 18000];
const y = (price: number) => 115 - (price - 10000) / 80;
const points = sampleMarket.prices.map((price, index) => ({
  x: 60 + index * 60, y: y(price), year: 2021 + index / 2, price,
}));

export function MarketInsights() {
  const { language } = useLanguage();
  const t = investmentCopy[language];
  const values = [sampleMarket.growth, sampleMarket.range, sampleMarket.demand[language]];

  return (
    <div className="mt-9 grid gap-6 lg:grid-cols-2">
      <section className={panel}>
        <h2 className={heading}>
          <ChartNoAxesColumnIncreasing aria-hidden="true" className="text-[var(--color-terracotta)]" />
          {t.insights} <span className="ms-auto font-sans text-xs tracking-wide">{t.demo}</span>
        </h2>
        <dl className="mt-7 grid grid-cols-3 divide-x divide-current/15 text-center">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col-reverse justify-end gap-2 px-1 py-5">
              <dt className="text-xs sm:text-base">{t.metrics[index]}</dt>
              <dd className="text-base font-bold tracking-tight sm:text-2xl xl:text-3xl"><bdi>{value}</bdi></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={panel}>
        <h2 className={heading}>
          <ChartSpline aria-hidden="true" className="text-[var(--color-terracotta)]" />
          {t.trend} <span className="ms-auto font-sans text-xs tracking-wide">{t.demo} · {t.currency}/{t.unit}</span>
        </h2>
        <svg viewBox="0 0 570 150" direction="ltr" className="mt-2 w-full" role="img"
          aria-label={points.filter(p => Number.isInteger(p.year)).map(p => p.year + " — " + p.price).join(", ")}>
          {ticks.map(tick => (
            <g key={tick}>
              <text x="2" y={y(tick) + 5} fill="currentColor">{tick / 1000}K</text>
              <path d={`M45 ${y(tick)} H550`} stroke="currentColor" opacity=".12" />
            </g>
          ))}
          <g className="text-[#17834d] dark:text-[#91e3b7]">
            <polygon points={`60,115 ${points.map(p => p.x + "," + p.y).join(" ")} 540,115`} fill="currentColor" opacity=".14" />
            <polyline points={points.map(p => p.x + "," + p.y).join(" ")} fill="none" stroke="currentColor" strokeWidth="3" />
            {points.map(p => <circle key={p.year} cx={p.x} cy={p.y} r="5" fill="currentColor" />)}
          </g>
          {points.filter(p => Number.isInteger(p.year)).map(p => (
            <text key={p.year} x={p.x} y="142" textAnchor="middle" fill="currentColor">{p.year}</text>
          ))}
        </svg>
      </section>
    </div>
  );
}
