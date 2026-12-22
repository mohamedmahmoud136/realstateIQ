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
    <article hidden={hidden} className="overflow-hidden rounded-2xl bg-white/70 shadow-sm dark:bg-white/10">
      <div className="relative aspect-[2.7]">
        <Image src={property.image} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw" className="object-cover" />
        <span className="absolute start-4 top-4 rounded-lg bg-[#9a3d0b] px-3 py-1 font-semibold text-white">
          {t.roi} ≈ <bdi dir="ltr">{number.format(property.roi)}%</bdi>
        </span>
        <button type="button" aria-pressed={favorite} aria-label={`${t.favorite} – ${title}`}
          onClick={() => setFavorite(!favorite)}
          className="absolute end-2 top-2 grid size-11 place-items-center rounded-full bg-black/40 text-white hover:bg-black/60 focus-visible:outline-offset-2">
          <Heart aria-hidden="true" fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold xl:text-lg">{title}</h3>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-sm">
          <span className="flex items-center gap-1"><MapPin size={16} aria-hidden="true" />{location}, {t.city}</span>
          <strong className="text-base">{money(property.price)}</strong>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/10 pt-3 text-xs font-medium xl:text-sm">
          <span className="flex items-center gap-1"><Building2 size={16} aria-hidden="true" />{units}</span>
          <span className="flex items-center gap-1"><Maximize2 size={15} aria-hidden="true" />{number.format(property.area)} {t.unit}</span>
          <span>{status}</span>
          <button type="button" aria-expanded={open} aria-controls={property.id} onClick={() => setOpen(!open)}
            className="flex min-h-11 items-center gap-1 rounded-lg border px-2 font-semibold text-[#903c14] hover:bg-[#b77956]/10 focus-visible:outline-offset-2 dark:text-[#ffc994]">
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
