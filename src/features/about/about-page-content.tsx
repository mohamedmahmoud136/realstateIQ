"use client";

import Image from "next/image";
import { CircleCheck, Eye, Gem, Target } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { aboutDictionaries } from "@/lib/i18n/about";

const principles = [
  { key: "mission", Icon: Target },
  { key: "vision", Icon: Eye },
  { key: "values", Icon: Gem },
] as const;

export function AboutPageContent() {
  const { language } = useLanguage();
  const copy = aboutDictionaries[language];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[var(--color-forest)] text-white">
        <div className="absolute inset-y-0 end-0 -z-10 w-full md:w-2/3">
          <Image
            src="/images/assiut-hero-1.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 67vw, 100vw"
            className="object-cover object-[center_45%]"
          />
          <div className="absolute inset-0 bg-[#152d27]/80 md:bg-transparent md:bg-linear-to-r md:from-[#263B35] md:via-[#263B35]/90 md:via-20% md:to-transparent md:to-65% rtl:md:bg-linear-to-l" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-11 lg:px-8">
          <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-limestone)] sm:text-lg md:w-1/2 lg:text-xl">
            {copy.intro}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {principles.map(({ key, Icon }) => (
            <section
              key={key}
              className="flex gap-4 rounded-2xl border border-black/5 bg-white/55 p-5 shadow-sm sm:p-6 dark:border-white/10 dark:bg-white/5"
            >
              <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fae6d4] text-[#994a21] sm:size-16">
                <Icon className="size-7 sm:size-9" aria-hidden="true" />
              </div>
              <div className="pt-2">
                <h2 className="text-xl font-bold tracking-tight xl:text-2xl">
                  {copy.principles[key].title}
                </h2>
                <p className="mt-3 leading-relaxed xl:text-lg">
                  {copy.principles[key].text}
                </p>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-8 grid items-center overflow-hidden rounded-2xl bg-white/50 md:grid-cols-[44%_1fr] lg:mt-12 dark:bg-white/5">
          <Image
            src="/images/about-residence.webp"
            width={1200}
            height={800}
            sizes="(min-width: 1280px) 535px, (min-width: 768px) 44vw, 100vw"
            alt=""
            className="w-full self-end rounded-2xl"
          />
          <div className="p-6 lg:p-10">
            <h2 className="flex items-center gap-5 font-serif text-3xl font-semibold tracking-tight after:h-0.5 after:w-1/5 after:bg-[var(--color-terracotta)] lg:text-4xl xl:text-5xl">
              {copy.why}
            </h2>
            <ul className="mt-7 space-y-4 lg:mt-10">
              {copy.highlights.map((text) => (
                <li key={text} className="flex items-start gap-4 leading-relaxed lg:text-lg xl:text-xl">
                  <CircleCheck aria-hidden="true" className="size-6 shrink-0 text-[#a25129] lg:size-7 dark:text-[#fae6d4]" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
