"use client";

import Link from "next/link";
import { Building2 } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { useLanguage } from "@/components/language-provider";
import { propertyDetailsDictionaries } from "@/lib/i18n/property-details";

export default function PropertyNotFound() {
  const { language } = useLanguage();
  const copy = propertyDetailsDictionaries[language].notFound;

  return (
    <div className="min-h-screen bg-[#F3F0E8] text-[#263B35]">
      <Navbar variant="solid" />
      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
        <div className="grid size-14 place-items-center rounded-full bg-[#263B35]/10 text-[#263B35]">
          <Building2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B77956]">
          {copy.code}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          {copy.heading}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#263B35]/80 sm:text-base">
          {copy.description}
        </p>
        <Link
          href="/properties"
          className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-[#263B35] px-6 text-sm font-medium text-[#F3F0E8] transition-colors hover:bg-[#1c2c28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263B35]"
        >
          {copy.backCta}
        </Link>
      </main>
    </div>
  );
}
