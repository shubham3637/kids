"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Logo } from "@/components/common/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Header() {
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.categories, href: "/categories" },
    { label: t.nav.coloringStudio, href: "/coloring" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.childSafety, href: "/child-safety" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-amber-100/90 bg-[#FFFDF7]/92 backdrop-blur-md">
      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <Logo showTagline />

        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-2 font-display text-[14px] font-bold text-slate-700 transition-colors hover:bg-amber-100/70 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher compact className="lg:hidden" />
          <LanguageSwitcher className="hidden lg:inline-flex" />

          <Link
            href="/coloring"
            className="hidden sm:inline-flex items-center gap-2 rounded-2xl border-b-4 border-rose-700 bg-rose-500 px-4 py-2 font-display text-sm font-bold text-white shadow-md shadow-rose-500/20 transition-all hover:bg-rose-400 hover:-translate-y-0.5 active:translate-y-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.nav.startColoring}</span>
          </Link>

          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
