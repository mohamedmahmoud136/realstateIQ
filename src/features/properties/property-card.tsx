"use client";

import Image from "next/image";
import Link from "next/link";
import { propertiesDictionaries } from "@/lib/i18n/properties";
import { Bath, BedDouble, MapPin, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import type { SampleProperty } from "@/features/properties/data/sample-properties";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: SampleProperty;
  featured?: boolean;
}

export function PropertyCard({ property, featured = false }: PropertyCardProps) {
  const { language } = useLanguage();
  const isAr = language === "ar";
  const labels = propertiesDictionaries[language].card;

  const formattedPrice = new Intl.NumberFormat(isAr ? "ar-EG" : "en-US").format(
    property.priceEgp
  );

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border bg-white/80 shadow-sm transition hover:shadow-md motion-safe:hover:-translate-y-0.5 dark:bg-white/10",
        featured ? "border-[#263B35]/20" : "border-[#A7A99A]/40"
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#263B35]/5">
        <Image
          src={`/images/properties/${property.id}.webp`}
          alt={labels.demoImageLabel}
          fill
          sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 768px) 46vw, 100vw"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              "rounded-sm px-2.5 py-1 text-xs font-semibold text-white shadow-xs",
              property.purpose === "buy" ? "bg-[#263B35]" : "bg-[#97421b]"
            )}
          >
            {property.purpose === "buy" ? labels.saleStatus : labels.rentStatus}
          </span>

          <span className="rounded-sm border border-[#263B35]/20 bg-[#F3F0E8]/95 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#263B35]">
            {labels.demoImageBadge}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-lg font-semibold tracking-tight tabular-nums xl:text-xl">
              {isAr
                ? `${formattedPrice} ${labels.currency}`
                : `${labels.currency} ${formattedPrice}`}
              {property.purpose === "rent" && (
                <span className="ms-1 font-sans text-xs font-normal text-current/70">
                  {labels.perMonth}
                </span>
              )}
            </p>
            <span className="text-sm font-medium text-[#95441d] dark:text-[#ffc994]">
              {property.typeLabel[language]}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">
            {property.title[language]}
          </h3>

          <p className="mt-2 flex items-center gap-1.5 text-sm text-current/75">
            <MapPin className="h-4 w-4 shrink-0 text-[#B77956]" aria-hidden="true" />
            <span>{property.locationLabel[language]}</span>
          </p>
        </div>

        <div className="mt-5 border-t border-current/15 pt-4">
          <dl className="flex flex-wrap justify-between gap-2 text-[0.81rem] text-current/85">
            <div className="flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 shrink-0 text-current/60" aria-hidden="true" />
              <dd>
                {property.areaSqm} {labels.areaUnit}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 shrink-0 text-current/60" aria-hidden="true" />
              <dd>
                {property.rooms} {labels.roomsLabel}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 shrink-0 text-current/60" aria-hidden="true" />
              <dd>
                {property.bathrooms} {labels.bathroomsLabel}
              </dd>
            </div>
          </dl>

          <Link
            href={`/properties/${property.id}`}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-lg border border-current/60 px-4 text-sm font-medium dark:focus-visible:outline-white transition-colors hover:bg-[#263B35] hover:text-[#F3F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]"
          >
            {labels.viewDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
