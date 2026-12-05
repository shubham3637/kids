"use client";

import Link from "next/link";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  const learningLinks = [
    { label: t.footer.allCategories, href: "/categories" },
    { label: t.footer.coloringCategory, href: "/categories/coloring" },
    { label: t.footer.coloringStudio, href: "/coloring" },
  ];

  const companyLinks = [
    { label: t.footer.aboutLink, href: "/about" },
    { label: t.footer.safetyPromise, href: "/child-safety" },
    { label: t.footer.contactLink, href: "/contact" },
  ];

  const legalLinks = [
    { label: t.footer.privacyLink, href: "/privacy-policy" },
    { label: t.footer.termsLink, href: "/terms" },
    { label: t.footer.childSafetyLink, href: "/child-safety" },
  ];

  return (
    <footer className="mt-20 border-t-2 border-amber-100 bg-gradient-to-b from-amber-50/50 via-sky-50/40 to-rose-50/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo showTagline />
            <p className="text-sm text-slate-600 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>{t.footer.badge}</span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              {t.footer.exploreHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {learningLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-semibold text-slate-600 transition-colors hover:text-rose-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              {t.footer.parentsHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-semibold text-slate-600 transition-colors hover:text-sky-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              {t.footer.safetyHeading}
            </h3>
            <ul className="space-y-2.5 text-sm mb-5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-semibold text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-amber-200/80 bg-white/80 p-4 text-xs text-slate-600">
              <p className="flex items-center gap-1.5 font-bold text-slate-800 mb-1">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                <span>{t.footer.parentTipTitle}</span>
              </p>
              <p>{t.footer.parentTipText}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-amber-200/60 pt-8 text-xs font-semibold text-slate-500 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p className="inline-flex items-center gap-1.5">
            <span>{t.footer.madeWith}</span>
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-hidden="true" />
            <span>{t.footer.forFamilies}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
