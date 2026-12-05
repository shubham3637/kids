"use client";

import { Palette, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/common/Button";
import { HeroStage3D } from "@/components/home/HeroStage3D";
import { useLanguage } from "@/i18n/LanguageProvider";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-[#FFFDF7] to-sky-50 pt-10 pb-20 sm:pt-14 sm:pb-24">
      <div
        aria-hidden="true"
        className="animate-cloud-drift pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sky-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-spin-gentle pointer-events-none absolute top-14 left-1/2 hidden lg:block text-amber-300/60 text-5xl select-none"
      >
        ✦
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-6 animate-pop-3d">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-amber-200 bg-white px-4 py-1.5 text-xs sm:text-sm font-extrabold text-amber-800 shadow-sm">
              <Sparkles
                className="h-4 w-4 text-amber-500 animate-wiggle-playful shrink-0"
                aria-hidden="true"
              />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              {t.hero.headingPrefix}{" "}
              <span className="relative inline-block text-rose-500">
                {t.hero.headingHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 16"
                  className="absolute -bottom-2 left-0 w-full text-amber-400"
                  fill="none"
                >
                  <path
                    d="M4 11C62 3 158 3 236 11"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-lg text-slate-600 font-medium leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <Button href="/coloring" variant="primary" size="lg" className="w-full sm:w-auto">
                <Palette className="h-5 w-5" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </Button>
              <Button href="/categories" variant="sunny" size="lg" className="w-full sm:w-auto">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
              {t.hero.trustBadges.map((item, idx) => (
                <div
                  key={item.label}
                  style={{ animationDelay: `${idx * 90}ms` }}
                  className="rounded-2xl border-2 border-b-4 border-amber-100 bg-white/95 px-3 py-2.5 shadow-sm transition-transform duration-200 hover:-translate-y-1"
                >
                  <p className="flex items-center gap-1 font-display text-xs font-extrabold text-slate-900">
                    <Star
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroStage3D />
          </div>
        </div>
      </div>
    </section>
  );
}
