"use client";

import { BookOpenCheck, CheckCircle2, Printer, ShieldCheck } from "lucide-react";
import { Button } from "@/components/common/Button";
import { useLanguage } from "@/i18n/LanguageProvider";

export function ParentFriendlySection() {
  const { t } = useLanguage();

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border-2 border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-6 sm:p-12 kiddo-shadow">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.parentSection.badge}</span>
              </span>

              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {t.parentSection.title}
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {t.parentSection.description}
              </p>

              <ul className="space-y-3 pt-1">
                {t.parentSection.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-700 font-semibold">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-3">
                <Button href="/child-safety" variant="mint">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.parentSection.safetyBtn}</span>
                </Button>
                <Button href="/about" variant="outline">
                  <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.parentSection.aboutBtn}</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-3xl border-2 border-white bg-white/90 p-6 shadow-md">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                      <Printer className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {t.parentSection.card1Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600">
                    {t.parentSection.card1Text}
                  </p>
                </div>

                <div className="rounded-3xl border-2 border-white bg-white/90 p-6 shadow-md">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 text-xl">
                      🎨
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {t.parentSection.card2Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600">
                    {t.parentSection.card2Text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
