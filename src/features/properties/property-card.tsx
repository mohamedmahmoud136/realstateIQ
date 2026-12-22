"use client";

import Link from "next/link";
import { Bath, BedDouble, Building2, MapPin, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { SampleProperty } from "@/features/properties/data/sample-properties";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: SampleProperty;
  featured?: boolean;
}

export function PropertyCard({ property, featured = false }: PropertyCardProps) {
  const { language, t: homeT } = useLanguage();
  const isAr = language === "ar";
  const labels =
    language === "ar"
      ? {
          demoBadge: "تجريبي",
          demoPlaceholder: "صورة عقار تجريبية",
          sale: "للبيع",
          rent: "للإيجار",
          perMonth: "/ شهرياً",
          currency: "ج.م",
          areaUnit: "م²",
          rooms: "غرف",
          baths: "حمام",
          viewDetails: "عرض التفاصيل",
        }
      : {
          demoBadge: "DEMO",
          demoPlaceholder: "Sample Property Placeholder",
          sale: "For Sale",
          rent: "For Rent",
          perMonth: "/ mo",
          currency: "EGP",
          areaUnit: "m²",
          rooms: "Rooms",
          baths: "Baths",
          viewDetails: "View Details",
        };
  void homeT;

  const formattedPrice = new Intl.NumberFormat(isAr ? "ar-EG" : "en-US").format(
    property.priceEgp
  );

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-sm border bg-white transition-shadow hover:shadow-md",
        featured ? "border-[#263B35]/20" : "border-[#A7A99A]/40"
      )}
    >
      {/* Clearly labeled DEMO image placeholder */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#263B35]/10 bg-[#263B35]/5">
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#263B35]/10 via-[#F3F0E8] to-[#A7A99A]/25 px-4 text-center">
          <Building2
            className="h-8 w-8 text-[#263B35]/50"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-xs font-medium tracking-wide text-[#263B35]/70">
            {labels.demoPlaceholder}
          </span>
        </div>

        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              "rounded-sm px-2.5 py-1 text-xs font-semibold text-white shadow-xs",
              property.purpose === "buy" ? "bg-[#263B35]" : "bg-[#B77956]"
            )}
          >
            {property.purpose === "buy" ? labels.sale : labels.rent}
          </span>

          <span className="rounded-sm border border-[#263B35]/20 bg-[#F3F0E8]/95 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#263B35]">
            {labels.demoBadge}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-serif text-xl font-semibold tracking-tight text-[#263B35]">
              {isAr
                ? `${formattedPrice} ${labels.currency}`
                : `${labels.currency} ${formattedPrice}`}
              {property.purpose === "rent" && (
                <span className="ms-1 font-sans text-xs font-normal text-[#263B35]/70">
                  {labels.perMonth}
                </span>
              )}
            </p>
            <span className="text-xs font-medium text-[#B77956]">
              {property.typeLabel[language]}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[#263B35]">
            {property.title[language]}
          </h3>

          <p className="mt-2 flex items-center gap-1.5 text-sm text-[#263B35]/75">
            <MapPin className="h-4 w-4 shrink-0 text-[#B77956]" aria-hidden="true" />
            <span>{property.locationLabel[language]}</span>
          </p>
        </div>

        <div className="mt-5 border-t border-[#263B35]/10 pt-4">
          <dl className="grid grid-cols-3 gap-2 text-xs text-[#263B35]/80">
            <div className="flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#263B35]/60" aria-hidden="true" />
              <dd>
                {property.areaSqm} {labels.areaUnit}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 shrink-0 text-[#263B35]/60" aria-hidden="true" />
              <dd>
                {property.rooms} {labels.rooms}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 shrink-0 text-[#263B35]/60" aria-hidden="true" />
              <dd>
                {property.bathrooms} {labels.baths}
              </dd>
            </div>
          </dl>

          <Link
            href={`/properties/${property.id}`}
            className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-sm border border-[#263B35] bg-transparent px-4 text-sm font-medium text-[#263B35] transition-colors hover:bg-[#263B35] hover:text-[#F3F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]"
          >
            {labels.viewDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
