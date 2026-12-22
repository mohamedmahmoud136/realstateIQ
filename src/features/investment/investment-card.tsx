import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Building2, Heart, MapPin, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { investmentCopy } from "@/lib/i18n/investment";
import type { sampleInvestments } from "./data/sample-investments";

type Props = { property: (typeof sampleInvestments)[number]; hidden: boolean };

export function InvestmentCard({ property, hidden }: Props) {
  const { language } = useLanguage();
  const t = investmentCopy[language];
  const [favorite, setFavorite] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, location, units, status] = property[language];
  const title = `${name} – ${location}`;
  const number = new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en", { maximumFractionDigits: 1 });
  const money = (amount: number) => `${t.currency} ${number.format(Math.round(amount))}`;

  return (
    <article hidden={hidden} className="group flex flex-col overflow-hidden [&[hidden]]:hidden rounded-2xl border border-current/5 bg-white/75 shadow-sm transition-shadow hover:shadow-md dark:bg-white/10">
      <div className="relative aspect-[2.15] shrink-0 overflow-hidden">
        <Image src={property.image} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
        <span className="absolute start-4 top-4 rounded-lg bg-[#9a3d0b] px-3 py-1 font-semibold text-white">
          {t.roi} ≈ <bdi dir="ltr">{number.format(property.roi)}%</bdi>
        </span>
        <button type="button" aria-pressed={favorite} aria-label={`${t.favorite} – ${title}`}
          onClick={() => setFavorite(!favorite)}
          className="absolute end-2 top-2 grid size-11 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/70 motion-safe:active:scale-90 focus-visible:outline-offset-2">
          <Heart aria-hidden="true" fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl leading-snug font-semibold tracking-tight xl:text-[1.35rem] rtl:tracking-normal">{title}</h3>
        <div className="mt-3 mb-auto flex flex-wrap items-center justify-between gap-1 text-sm lg:max-xl:flex-col lg:max-xl:items-start">
          <span className="flex items-center gap-1"><MapPin size={16} aria-hidden="true" />{location}, {t.city}</span>
          <strong className="text-base">{money(property.price)}</strong>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/10 pt-4 text-[0.81rem] font-medium">
          <span className="flex items-center gap-1"><Building2 size={16} aria-hidden="true" />{units}</span>
          <span className="flex items-center gap-1"><Maximize2 size={15} aria-hidden="true" />{number.format(property.area)} {t.unit}</span>
          <span>{status}</span>
          <button type="button" aria-expanded={open} aria-controls={property.id} onClick={() => setOpen(!open)}
            className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border px-2 text-sm font-semibold text-[#903c14] transition hover:bg-[#903c14] hover:text-white motion-safe:active:scale-[.99] focus-visible:outline-offset-2 dark:text-[#ffc994]">
            {open ? t.hide : t.details}<ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
          </button>
        </div>
        <div hidden={!open} id={property.id} className="mt-3 space-y-2 border-t border-current/10 pt-3 text-sm">
          <p>{t.cost} <strong>{money(property.price / property.area)}</strong></p>
          <p>{t.income} <strong>{money(property.price * property.roi / 100)}</strong></p>
          <p>{t.explanation}</p>
        </div>
      </div>
    </article>
  );
}
