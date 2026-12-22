"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  MapPin,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLanguage } from "@/components/language-provider";
import { pageWidth } from "@/components/layout/page-width";
import type { SampleProperty } from "@/features/properties/data/sample-properties";
import { propertyDetailsDictionaries } from "@/lib/i18n/property-details";
import { cn } from "@/lib/utils";

type TabKey = "overview" | "specifications" | "neighborhood";

const inquirySchema = z.object({
  name: z.string().trim().min(2),
  contact: z.string().trim().min(5),
  message: z.string().trim().min(8),
});

type InquiryInput = z.infer<typeof inquirySchema>;

export function PropertyDetailsContent({
  property,
}: {
  property: SampleProperty;
}) {
  const { language, direction } = useLanguage();
  const dict = propertyDetailsDictionaries[language];
  const isAr = language === "ar";
  const BackIcon = direction === "rtl" ? ArrowRight : ArrowLeft;

  const [activeSlide, setActiveSlide] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState<TabKey>("overview");
  const [submittedName, setSubmittedName] = React.useState<string | null>(null);

  const galleryItems = React.useMemo(
    () => [
      {
        src: `/images/properties/${property.id}.webp`,
        label: dict.gallery.mainLabel,
      },
      {
        src: "/images/assiut-hero-1.webp",
        label: dict.gallery.contextLabel,
      },
    ],
    [property.id, dict.gallery.mainLabel, dict.gallery.contextLabel]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: "", contact: "", message: "" },
  });

  const formattedPrice = new Intl.NumberFormat(isAr ? "ar-EG" : "en-US").format(
    property.priceEgp
  );
  const pricePerSqm = Math.round(property.priceEgp / property.areaSqm);
  const formattedPricePerSqm = new Intl.NumberFormat(
    isAr ? "ar-EG" : "en-US"
  ).format(pricePerSqm);

  const onSubmit = (data: InquiryInput) => {
    setSubmittedName(data.name);
  };

  const specItems = [
    {
      label: dict.specs.area,
      value: `${property.areaSqm} ${dict.areaUnit}`,
      Icon: Maximize2,
    },
    {
      label: dict.specs.rooms,
      value: String(property.rooms),
      Icon: BedDouble,
    },
    {
      label: dict.specs.bathrooms,
      value: String(property.bathrooms),
      Icon: Bath,
    },
    {
      label: dict.specs.type,
      value: property.typeLabel[language],
      Icon: Building2,
    },
    {
      label: dict.specs.purpose,
      value: property.purpose === "buy" ? dict.saleStatus : dict.rentStatus,
      Icon: Sparkles,
    },
    {
      label: dict.specs.location,
      value: property.locationLabel[language],
      Icon: MapPin,
    },
  ];

  const inputClass =
    "h-11 w-full rounded-lg border border-[#263B35]/20 bg-white px-3 text-sm text-[#263B35] transition-colors focus:border-[#263B35] focus:outline-2 focus:outline-offset-0 focus:outline-[#263B35] aria-invalid:border-red-600";

  return (
    <div className="min-h-screen bg-[#F3F0E8] py-8 text-[#263B35] sm:py-12">
      <div className={pageWidth}>
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#263B35]/80 transition-colors hover:text-[#263B35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#263B35]"
        >
          <BackIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{dict.backToProperties}</span>
        </Link>

        {/* Demo notice */}
        <div
          role="note"
          className="mt-5 flex flex-wrap items-center gap-2.5 rounded-lg border border-[#263B35]/15 bg-white/80 px-4 py-3 text-xs text-[#263B35]/85 sm:text-sm"
        >
          <span className="rounded-sm bg-[#B77956] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
            {dict.demoBadge}
          </span>
          <span>{dict.demoBanner}</span>
        </div>

        {/* Property Header */}
        <header className="mt-6 flex flex-col justify-between gap-4 border-b border-[#263B35]/15 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "rounded-sm px-2.5 py-1 text-xs font-semibold text-white",
                  property.purpose === "buy" ? "bg-[#263B35]" : "bg-[#97421b]"
                )}
              >
                {property.purpose === "buy" ? dict.saleStatus : dict.rentStatus}
              </span>
              <span className="rounded-sm border border-[#263B35]/20 bg-white px-2.5 py-1 text-xs font-medium text-[#263B35]">
                {property.typeLabel[language]}
              </span>
            </div>

            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#263B35] sm:text-4xl lg:text-5xl">
              {property.title[language]}
            </h1>

            <p className="mt-2.5 flex items-center gap-1.5 text-sm text-[#263B35]/80 sm:text-base">
              <MapPin
                className="h-4 w-4 shrink-0 text-[#B77956]"
                aria-hidden="true"
              />
              <span>{property.locationLabel[language]}</span>
            </p>
          </div>

          <div className="shrink-0">
            <p className="font-serif text-2xl font-semibold tabular-nums text-[#263B35] sm:text-3xl lg:text-4xl">
              {isAr
                ? `${formattedPrice} ${dict.currency}`
                : `${dict.currency} ${formattedPrice}`}
              {property.purpose === "rent" && (
                <span className="ms-1.5 font-sans text-sm font-normal text-[#263B35]/75">
                  {dict.perMonth}
                </span>
              )}
            </p>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {/* Image Gallery */}
            <section aria-label={dict.gallery.ariaLabel}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#263B35]/15 bg-[#263B35]/5 shadow-sm">
                <Image
                  src={galleryItems[activeSlide].src}
                  alt={`${property.title[language]} — ${galleryItems[activeSlide].label}`}
                  fill
                  unoptimized
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-center"
                />
                <span className="absolute end-3 top-3 rounded-sm border border-[#263B35]/20 bg-[#F3F0E8]/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#263B35]">
                  {dict.demoBadge}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:max-w-sm">
                {galleryItems.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={dict.gallery.selectView(idx + 1)}
                    aria-pressed={activeSlide === idx}
                    className={cn(
                      "relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]",
                      activeSlide === idx
                        ? "border-[#B77956] shadow-sm"
                        : "border-transparent opacity-75 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={item.src}
                      alt={item.label}
                      fill
                      unoptimized
                      sizes="180px"
                      className="object-cover object-center"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Property Specifications */}
            <section className="rounded-2xl border border-[#263B35]/15 bg-white/80 p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#263B35]">
                {dict.specs.heading}
              </h2>
              <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {specItems.map(({ label, value, Icon }) => (
                  <div
                    key={label}
                    className="rounded-lg border border-[#263B35]/10 bg-[#F3F0E8]/70 p-3.5"
                  >
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-[#263B35]/70">
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-[#B77956]"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-[#263B35] sm:text-base">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Property Information Tabs */}
            <section className="rounded-2xl border border-[#263B35]/15 bg-white/80 p-6">
              <div
                role="tablist"
                aria-label={dict.tabs.ariaLabel}
                className="flex flex-wrap gap-2 border-b border-[#263B35]/15 pb-3"
              >
                {(
                  [
                    { key: "overview", label: dict.tabs.overview },
                    { key: "specifications", label: dict.tabs.specifications },
                    { key: "neighborhood", label: dict.tabs.neighborhood },
                  ] as const
                ).map((tab) => {
                  const selected = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      type="button"
                      id={`tab-${tab.key}`}
                      aria-selected={selected}
                      aria-controls={`panel-${tab.key}`}
                      onClick={() => setActiveTab(tab.key)}
                      className={cn(
                        "rounded-sm px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]",
                        selected
                          ? "bg-[#263B35] text-[#F3F0E8]"
                          : "bg-[#F3F0E8] text-[#263B35]/80 hover:text-[#263B35]"
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`panel-${activeTab}`}
                aria-labelledby={`tab-${activeTab}`}
                className="mt-5 text-sm leading-relaxed text-[#263B35]/85 sm:text-base"
              >
                {activeTab === "overview" && (
                  <p>
                    {dict.tabs.overviewBody(
                      property.title[language],
                      property.locationLabel[language],
                      property.areaSqm
                    )}
                  </p>
                )}

                {activeTab === "specifications" && (
                  <dl className="divide-y divide-[#263B35]/10">
                    {specItems.map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between py-2.5"
                      >
                        <dt className="text-[#263B35]/70">{label}</dt>
                        <dd className="font-medium text-[#263B35]">{value}</dd>
                      </div>
                    ))}
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-[#263B35]/70">
                        {dict.specs.referenceId}
                      </dt>
                      <dd className="font-mono text-xs text-[#263B35]">
                        {property.id}
                      </dd>
                    </div>
                  </dl>
                )}

                {activeTab === "neighborhood" && (
                  <p>{dict.tabs.neighborhoodByLocation[property.locationKey]}</p>
                )}
              </div>
            </section>

            {/* Location / Map Section */}
            <section className="rounded-2xl border border-[#263B35]/15 bg-white/80 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#263B35]">
                    {dict.map.heading}
                  </h2>
                  <p className="mt-1 text-sm text-[#263B35]/75">
                    {property.locationLabel[language]} — {dict.map.subtitle}
                  </p>
                </div>
                <span className="rounded-sm bg-[#A7A99A]/30 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#263B35]">
                  {dict.map.badge}
                </span>
              </div>

              <div className="mt-4 flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#263B35]/25 bg-gradient-to-br from-[#F3F0E8] to-[#A7A99A]/20 p-6 text-center">
                <MapPin
                  className="h-8 w-8 text-[#B77956]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <p className="mt-2 font-serif text-lg font-medium text-[#263B35]">
                  {property.locationLabel[language]}
                </p>
                <p className="mt-1 max-w-md text-xs text-[#263B35]/75 sm:text-sm">
                  {dict.map.caption}
                </p>
              </div>
            </section>
          </div>

          {/* Right Column: AI Valuation DEMO + Contact Owner / Request Viewing */}
          <aside className="space-y-6 lg:col-span-4">
            {/* AI Valuation Section (Clearly marked DEMO) */}
            <section className="rounded-2xl border border-[#263B35]/20 bg-[#263B35] p-6 text-[#F3F0E8] shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold">
                  {dict.aiValuation.heading}
                </h2>
                <span className="rounded-sm bg-[#B77956] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {dict.aiValuation.badge}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#F3F0E8]/85 sm:text-sm">
                {dict.aiValuation.description}
              </p>

              <div className="mt-4 rounded-lg border border-white/15 bg-white/10 p-3.5">
                <p className="text-xs text-[#F3F0E8]/75">
                  {dict.aiValuation.samplePricePerSqmLabel}
                </p>
                <p className="mt-1 font-serif text-xl font-semibold tabular-nums">
                  {isAr
                    ? `${formattedPricePerSqm} ${dict.currency} / ${dict.areaUnit}`
                    : `${dict.currency} ${formattedPricePerSqm} / ${dict.areaUnit}`}
                </p>
              </div>

              <Link
                href="/ai-valuation"
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#B77956] px-4 text-sm font-medium text-white transition-colors hover:bg-[#a36846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{dict.aiValuation.ctaLabel}</span>
              </Link>
            </section>

            {/* Contact Owner / Request Viewing */}
            <section className="rounded-2xl border border-[#263B35]/15 bg-white/85 p-6 shadow-sm">
              <h2 className="font-serif text-xl font-semibold text-[#263B35]">
                {dict.inquiry.heading}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#263B35]/75 sm:text-sm">
                {dict.inquiry.subheading}
              </p>

              <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="mt-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="viewing-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.inquiry.nameLabel}
                  </label>
                  <input
                    id="viewing-name"
                    type="text"
                    placeholder={dict.inquiry.namePlaceholder}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "viewing-name-error" : undefined}
                    className={inputClass}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p
                      id="viewing-name-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {dict.inquiry.invalidName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="viewing-contact"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.inquiry.contactLabel}
                  </label>
                  <input
                    id="viewing-contact"
                    type="text"
                    placeholder={dict.inquiry.contactPlaceholder}
                    aria-invalid={!!errors.contact}
                    aria-describedby={
                      errors.contact ? "viewing-contact-error" : undefined
                    }
                    className={inputClass}
                    {...register("contact")}
                  />
                  {errors.contact && (
                    <p
                      id="viewing-contact-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {dict.inquiry.invalidContact}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="viewing-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#263B35]/80"
                  >
                    {dict.inquiry.messageLabel}
                  </label>
                  <textarea
                    id="viewing-message"
                    rows={3}
                    placeholder={dict.inquiry.messagePlaceholder}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "viewing-message-error" : undefined
                    }
                    className="w-full rounded-lg border border-[#263B35]/20 bg-white p-3 text-sm text-[#263B35] transition-colors focus:border-[#263B35] focus:outline-2 focus:outline-offset-0 focus:outline-[#263B35] aria-invalid:border-red-600"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p
                      id="viewing-message-error"
                      role="alert"
                      className="mt-1 text-xs text-red-700"
                    >
                      {dict.inquiry.invalidMessage}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#263B35] px-4 text-sm font-medium text-[#F3F0E8] transition-colors hover:bg-[#1c2c28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]"
                >
                  {dict.inquiry.submitLabel}
                </button>
              </form>

              {submittedName && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-lg border border-[#B77956]/40 bg-[#F3F0E8] p-3 text-xs text-[#263B35]"
                >
                  <span className="me-2 inline-block rounded-sm bg-[#B77956] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {dict.inquiry.demoNoticeBadge}
                  </span>
                  <span>{dict.inquiry.demoSubmittedText(submittedName)}</span>
                </div>
              )}
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
