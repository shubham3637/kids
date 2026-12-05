"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getToneStyle } from "@/config/theme";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import type { ThemeTone } from "@/types/content";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  emoji?: string;
  tone?: ThemeTone;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageBanner({
  eyebrow,
  title,
  description,
  emoji,
  tone = "sky",
  breadcrumbs,
}: PageBannerProps) {
  const style = getToneStyle(tone);
  const { t } = useLanguage();

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b-2 py-12 sm:py-16",
        style.bgCard,
        style.border
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-sm font-bold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900 transition-colors">
              {t.nav.home}
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-slate-900 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-800">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl space-y-3">
            {eyebrow && (
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider",
                  style.badgeBg,
                  style.badgeText
                )}
              >
                {eyebrow}
              </span>
            )}
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
              {description}
            </p>
          </div>

          {emoji && (
            <div
              aria-hidden="true"
              className="flex h-16 w-16 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl sm:rounded-3xl border-2 border-white bg-white/85 text-3xl sm:text-5xl shadow-lg"
            >
              {emoji}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
