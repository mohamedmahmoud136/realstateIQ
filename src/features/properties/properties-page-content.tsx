"use client";

import * as React from "react";
import Image from "next/image";
import styles from "@/components/layout/page-hero.module.css";
import { pageWidth } from "@/components/layout/page-width";
import listings from "@/components/layout/featured-listings.module.css";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { propertiesDictionaries } from "@/lib/i18n/properties";
import {
  SAMPLE_PROPERTIES,
  type SampleProperty,
} from "@/features/properties/data/sample-properties";
import { PropertyCard } from "@/features/properties/property-card";

function matchesPriceRange(priceEgp: number, range: string): boolean {
  switch (range) {
    case "under-1.5m":
      return priceEgp < 1_500_000;
    case "1.5m-3m":
      return priceEgp >= 1_500_000 && priceEgp <= 3_000_000;
    case "3m-6m":
      return priceEgp > 3_000_000 && priceEgp <= 6_000_000;
    case "6m-plus":
      return priceEgp > 6_000_000;
    default:
      return true;
  }
}

function sortProperties(
  items: SampleProperty[],
  sortBy: string
): SampleProperty[] {
  const copy = [...items];
  switch (sortBy) {
    case "price-asc":
      return copy.sort((a, b) => a.priceEgp - b.priceEgp);
    case "price-desc":
      return copy.sort((a, b) => b.priceEgp - a.priceEgp);
    case "area-desc":
      return copy.sort((a, b) => b.areaSqm - a.areaSqm);
    case "featured":
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

export function PropertiesPageContent() {
  const { language } = useLanguage();
  const dict = propertiesDictionaries[language];

  const [location, setLocation] = React.useState("all-assiut");
  const [propertyType, setPropertyType] = React.useState("all");
  const [purpose, setPurpose] = React.useState("all");
  const [priceRange, setPriceRange] = React.useState("any");
  const [sortBy, setSortBy] = React.useState("featured");

  const featuredProperties = React.useMemo(
    () => SAMPLE_PROPERTIES.filter((item) => item.featured).slice(0, 3),
    []
  );

  const filteredListings = React.useMemo(() => {
    const filtered = SAMPLE_PROPERTIES.filter((item) => {
      if (location !== "all-assiut" && item.locationKey !== location) {
        return false;
      }
      if (propertyType !== "all" && item.propertyType !== propertyType) {
        return false;
      }
      if (purpose !== "all" && item.purpose !== purpose) {
        return false;
      }
      if (!matchesPriceRange(item.priceEgp, priceRange)) {
        return false;
      }
      return true;
    });

    return sortProperties(filtered, sortBy);
  }, [location, propertyType, purpose, priceRange, sortBy]);

  const hasActiveFilters =
    location !== "all-assiut" ||
    propertyType !== "all" ||
    purpose !== "all" ||
    priceRange !== "any" ||
    sortBy !== "featured";

  const handleResetFilters = () => {
    setLocation("all-assiut");
    setPropertyType("all");
    setPurpose("all");
    setPriceRange("any");
    setSortBy("featured");
  };

  const selectClassName =
    "h-12 w-full rounded-lg border border-[#263B35]/20 bg-white px-3 text-sm text-[#263B35] transition-colors focus:border-[#263B35] focus:outline-2 focus:outline-offset-0 focus:outline-[#263B35]";

  return (
    <div className="min-h-screen bg-[#F3F0E8] text-[#263B35] dark:bg-[#263B35] dark:text-[#F3F0E8]">
      <section className={styles.hero} data-enter="">
        <div className={styles.river}>
          <Image src="/images/assiut-hero-2.webp" alt="" fill preload
            sizes="(min-width: 768px) 64vw, 100vw" className="object-cover object-[center_40%]" />
        </div>
        <div className={`${pageWidth} pt-10 pb-40 sm:pb-48 md:py-14`}>
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-[#ffcea9] rtl:tracking-normal">
            {dict.banner.eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight md:w-1/2 lg:text-5xl xl:text-6xl rtl:tracking-normal">
            {dict.banner.heading}
          </h1>
          <p className="mt-4 max-w-[50ch] leading-relaxed text-pretty text-[#F3F0E8] md:w-[46%] lg:text-lg rtl:leading-loose">
            {dict.banner.description}
          </p>
        </div>
      </section>
      <div className={pageWidth}>
        <div role="note" className="flex flex-wrap items-center gap-3 border-b border-current/15 py-5 text-sm leading-relaxed">
          <span className="rounded-md bg-[#97421b] px-3 py-1 text-xs font-semibold tracking-wide text-white">
            {dict.banner.demoBadge}
          </span>
          <span className="min-w-56 flex-1">{dict.banner.demoNotice}</span>
        </div>
      </div>

      {/* Featured Properties (3 cards in one row on desktop) */}
      <section className={`${pageWidth} pt-8 pb-12`}>
        <div className="mb-8">
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl rtl:tracking-normal">
            {dict.featured.heading}
          </h2>
          <p className="mt-2 text-sm text-current/75 sm:text-base">
            {dict.featured.subheading}
          </p>
        </div>

        <div className={`${listings.featured} grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} featured />
          ))}
        </div>
      </section>

      {/* Filters, Sorting, and Complete Property Listings Grid */}
      <section className="border-t border-[#263B35]/10 bg-white/40 dark:bg-black/10 py-12 sm:py-14">
        <div className={pageWidth}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl rtl:tracking-normal">
                {dict.listings.heading}
              </h2>
              <p className="mt-1 text-sm text-current/75">
                {dict.listings.countLabel(filteredListings.length)}
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#263B35]/25 bg-white px-3 text-xs font-medium text-[#263B35] transition-colors hover:bg-[#263B35] hover:text-[#F3F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.listings.resetFilters}</span>
              </button>
            )}
          </div>

          <div
            role="region"
            aria-label={dict.filters.ariaLabel}
            className="mb-8 rounded-2xl border border-current/10 bg-[#F3F0E8] p-5 sm:p-6 dark:bg-white/5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="filter-location"
                  className="text-sm font-semibold"
                >
                  {dict.filters.locationLabel}
                </label>
                <select
                  id="filter-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={selectClassName}
                >
                  {dict.filters.locations.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="filter-type"
                  className="text-sm font-semibold"
                >
                  {dict.filters.propertyTypeLabel}
                </label>
                <select
                  id="filter-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className={selectClassName}
                >
                  {dict.filters.propertyTypes.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="filter-purpose"
                  className="text-sm font-semibold"
                >
                  {dict.filters.purposeLabel}
                </label>
                <select
                  id="filter-purpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className={selectClassName}
                >
                  {dict.filters.purposes.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="filter-price"
                  className="text-sm font-semibold"
                >
                  {dict.filters.priceRangeLabel}
                </label>
                <select
                  id="filter-price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className={selectClassName}
                >
                  {dict.filters.priceRanges.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
                <label
                  htmlFor="filter-sort"
                  className="text-sm font-semibold"
                >
                  {dict.filters.sortLabel}
                </label>
                <select
                  id="filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={selectClassName}
                >
                  {dict.filters.sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {filteredListings.length === 0 ? (
            <div className="rounded-lg border border-[#A7A99A]/50 bg-[#F3F0E8] dark:bg-white/10 px-6 py-12 text-center">
              <h3 className="font-serif text-xl font-semibold">
                {dict.listings.emptyHeading}
              </h3>
              <p className="mt-2 text-sm text-current/75">
                {dict.listings.emptyDescription}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex h-12 items-center justify-center rounded-lg bg-[#263B35] px-5 text-sm font-medium text-[#F3F0E8] transition-colors hover:bg-[#1c2c28]"
              >
                {dict.listings.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
