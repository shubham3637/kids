"use client";

import Link from "next/link";
import { Palette, Sparkles } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Card } from "@/components/common/Card";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ColoringPage } from "@/types/content";

interface ColoringCardProps {
  page: ColoringPage;
}

export function ColoringCard({ page }: ColoringCardProps) {
  const { t } = useLanguage();
  const localized = t.coloringData.pages[page.slug];
  const title = localized?.title ?? page.title;
  const description = localized?.description ?? page.description;

  return (
    <Card tone={page.tone} className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="relative mb-4 flex h-36 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300/90 bg-white text-6xl">
          <span aria-hidden="true">{page.emoji}</span>
          {page.isBigCartoon && (
            <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800 shadow-xs">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{t.cards.bigCartoon}</span>
            </span>
          )}
        </div>

        <div className="mb-3 flex items-center justify-between gap-2">
          <Badge tone={page.tone}>{t.cards.ageLabel(page.ageGroup)}</Badge>
          <div className="flex items-center gap-1" aria-label="Suggested crayon colors">
            {page.suggestedColors.slice(0, 4).map((hex) => (
              <span
                key={hex}
                className="h-4 w-4 rounded-full border border-white shadow-sm"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900">
          {title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-5 pt-2">
        <Link
          href={`/coloring?template=${page.slug}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-violet-700 bg-violet-500 px-4 py-2.5 font-display text-sm font-bold text-white shadow-sm transition-all hover:bg-violet-400 active:translate-y-[2px]"
        >
          <Palette className="h-4 w-4" aria-hidden="true" />
          <span>{t.cards.colorOrPrint}</span>
        </Link>
      </div>
    </Card>
  );
}
