"use client";

import Image from "next/image";
import { CircleCheck, Eye, Gem, Target } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { aboutDictionaries } from "@/lib/i18n/about";
import styles from "@/components/layout/page-hero.module.css";
import { pageWidth } from "@/components/layout/page-width";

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
      <section className={styles.hero} data-enter="">
        <div className={styles.river}>
          <Image
            src="/images/assiut-hero-1.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 64vw, 100vw"
            className="object-cover object-[center_48%]"
          />
        </div>
        <div className={`${pageWidth} pt-10 pb-44 sm:pb-56 md:py-14 lg:py-16`}>
          <h1 className="font-serif text-[clamp(2.15rem,5vw,4.5rem)] leading-[1.12] font-semibold tracking-[-0.035em] rtl:leading-snug rtl:tracking-normal">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-[49ch] leading-relaxed text-pretty text-[var(--color-limestone)] md:w-[47%] lg:text-lg xl:text-xl rtl:leading-loose">
            {copy.intro}
          </p>
        </div>
      </section>

      <div className={`${pageWidth} py-7 lg:py-10`}>
        <div className="grid divide-y divide-current/15 rounded-2xl border border-current/5 bg-white/60 px-5 shadow-[0_4px_18px_#263b3506] md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0 md:py-7 dark:bg-white/5">
          {principles.map(({ key, Icon }) => (
            <section
              key={key}
              className="group flex gap-4 py-6 md:flex-col md:px-5 md:py-0 lg:flex-row lg:px-6 xl:px-8"
            >
              <div className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f6e6d7] text-[#96491f] transition-colors duration-300 group-hover:bg-[#efd6bf] xl:size-14">
                <Icon className="size-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110 xl:size-7" strokeWidth={1.65} aria-hidden="true" />
              </div>
              <div className="pt-1 md:pt-0 lg:pt-1 xl:pt-2">
                <h2 className="font-serif text-2xl leading-tight font-semibold tracking-tight xl:text-[1.7rem] rtl:tracking-normal">
                  {copy.principles[key].title}
                </h2>
                <p className="mt-2.5 leading-relaxed text-pretty text-current/85 rtl:leading-loose">
                  {copy.principles[key].text}
                </p>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-9 grid items-center gap-6 md:grid-cols-[44%_1fr] md:gap-10 lg:mt-12 lg:gap-16">
          <div className="order-last overflow-hidden rounded-2xl md:order-first">
            <Image
              src="/images/about-residence.webp"
              width={1200}
              height={800}
              sizes="(min-width: 1280px) 535px, (min-width: 768px) 44vw, 100vw"
              alt=""
              className="w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:hover:scale-[1.025]"
            />
          </div>
          <div>
            <h2 className="flex items-center gap-5 font-serif text-3xl font-semibold tracking-tight after:h-0.5 after:w-1/6 after:bg-[var(--color-terracotta)] lg:text-4xl xl:text-5xl rtl:tracking-normal">
              {copy.why}
            </h2>
            <ul className="mt-4 divide-y divide-current/15 lg:mt-6">
              {copy.highlights.map((text) => (
                <li key={text} className="flex items-start gap-3 py-3 leading-relaxed lg:gap-4 lg:py-4 lg:text-lg">
                  <CircleCheck strokeWidth={1.75} aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#a25129] lg:size-6 dark:text-[#fae6d4]" />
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
