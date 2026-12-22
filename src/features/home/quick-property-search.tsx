"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

interface SearchSelection {
  location: string;
  propertyType: string;
  purpose: string;
  priceRange: string;
}

export function QuickPropertySearch() {
  const { t } = useLanguage();
  const [location, setLocation] = React.useState(t.search.locations[0].value);
  const [propertyType, setPropertyType] = React.useState(
    t.search.propertyTypes[0].value
  );
  const [purpose, setPurpose] = React.useState(t.search.purposes[0].value);
  const [priceRange, setPriceRange] = React.useState(
    t.search.priceRanges[0].value
  );
  const [submittedSelection, setSubmittedSelection] =
    React.useState<SearchSelection | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedSelection({ location, propertyType, purpose, priceRange });
  };

  const findLabel = (
    options: { value: string; label: string }[],
    selected: string
  ) => options.find((opt) => opt.value === selected)?.label ?? selected;

  const submittedCriteria = submittedSelection
    ? [
        findLabel(t.search.locations, submittedSelection.location),
        findLabel(t.search.propertyTypes, submittedSelection.propertyType),
        findLabel(t.search.purposes, submittedSelection.purpose),
        findLabel(t.search.priceRanges, submittedSelection.priceRange),
      ].join(" · ")
    : null;

  const selectClassName =
    "h-11 w-full rounded-sm border border-[#263B35]/20 bg-white px-3 text-sm text-[#263B35] transition-colors focus:border-[#263B35] focus:outline-2 focus:outline-offset-0 focus:outline-[#263B35]";

  return (
    <section
      aria-label={t.search.ariaLabel}
      className="w-full rounded-sm border border-white/25 bg-[#F3F0E8]/95 p-4 text-[#263B35] shadow-2xl backdrop-blur-md sm:p-5 lg:p-6"
    >
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end lg:gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="search-location"
            className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
          >
            {t.search.locationLabel}
          </label>
          <select
            id="search-location"
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={selectClassName}
          >
            {t.search.locations.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="search-property-type"
            className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
          >
            {t.search.propertyTypeLabel}
          </label>
          <select
            id="search-property-type"
            name="propertyType"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className={selectClassName}
          >
            {t.search.propertyTypes.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="search-purpose"
            className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
          >
            {t.search.purposeLabel}
          </label>
          <select
            id="search-purpose"
            name="purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className={selectClassName}
          >
            {t.search.purposes.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="search-price-range"
            className="text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
          >
            {t.search.priceRangeLabel}
          </label>
          <select
            id="search-price-range"
            name="priceRange"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className={selectClassName}
          >
            {t.search.priceRanges.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#263B35] px-5 text-sm font-medium text-[#F3F0E8] transition-colors hover:bg-[#1c2c28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35] sm:col-span-2 lg:col-span-1"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.search.submitLabel}</span>
        </button>
      </form>

      {submittedCriteria && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#263B35]/15 pt-3 text-xs text-[#263B35]/90 sm:text-sm"
        >
          <span className="rounded-sm bg-[#B77956] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
            {t.search.demoBadge}
          </span>
          <span>
            {t.search.demoMessagePrefix} <strong>{submittedCriteria}</strong> —{" "}
            {t.search.demoMessageSuffix}
          </span>
        </div>
      )}
    </section>
  );
}
