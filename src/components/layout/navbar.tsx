"use client";

import * as React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

interface NavbarProps {
  variant?: "transparent" | "solid";
}

export function Navbar({ variant = "transparent" }: NavbarProps) {
  const { t, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    if (variant === "solid") return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/properties", label: t.nav.properties },
    { href: "/ai-valuation", label: t.nav.aiValuation },
    { href: "/investment", label: t.nav.investment },
    { href: "/about", label: t.nav.about },
  ];

  const isSolid = variant === "solid";

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50 transition-colors duration-300",
        isSolid
          ? "sticky border-b border-white/15 bg-[#263B35] shadow-sm"
          : cn(
              "fixed",
              isScrolled
                ? "border-b border-white/15 bg-[#263B35]/90 backdrop-blur-md shadow-sm"
                : "bg-gradient-to-b from-black/55 to-transparent"
            )
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            className="shrink-0 font-serif text-xl font-semibold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-2xl"
          >
            {t.brandName}
          </Link>

          <nav
            aria-label={t.nav.ariaLabel}
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.switchLanguageAria}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-white/30 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.nav.switchLanguageLabel}</span>
            </button>

            <Link
              href="/contact"
              className="inline-flex h-9 items-center justify-center rounded-sm bg-[#B77956] px-3.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#a36846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-sm"
            >
              {t.nav.contactUs}
            </Link>
          </div>
        </div>

        {/* Horizontal navigation row for tablet and mobile (no sidebar) */}
        <nav
          aria-label={t.nav.ariaLabel}
          className="flex items-center gap-5 overflow-x-auto border-t border-white/15 py-2.5 lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-xs font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
