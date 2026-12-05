"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { getToneStyle } from "@/config/theme";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/content";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const toneStyle = getToneStyle(category.tone);
  const { t } = useLanguage();

  const isColoring = category.slug === "coloring";
  const name = isColoring ? t.coloringData.category.name : category.name;
  const description = isColoring
    ? t.coloringData.category.description
    : category.description;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group block h-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-rose-400 rounded-3xl"
    >
      <Card tone={category.tone} className="flex h-full flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white bg-white/90 text-3xl shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
              aria-hidden="true"
            >
              {category.emoji}
            </div>
            <Badge tone={category.tone}>{t.cards.ageLabel(category.ageGroup)}</Badge>
          </div>

          <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-slate-950">
            {name}
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-200/60 pt-4 text-sm font-bold">
          <span className="text-slate-500">
            {t.cards.activitiesCount(category.activityCount)}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-1",
              toneStyle.accentText
            )}
          >
            <span>{t.cards.explore}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Card>
    </Link>
  );
}
