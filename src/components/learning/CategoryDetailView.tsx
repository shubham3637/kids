"use client";

import { Sparkles } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { PageBanner } from "@/components/layout/PageBanner";
import { ColoringCard } from "@/components/learning/ColoringCard";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Category, ColoringPage } from "@/types/content";

interface CategoryDetailViewProps {
  category: Category;
  coloringPages: ColoringPage[];
}

export function CategoryDetailView({
  category,
  coloringPages,
}: CategoryDetailViewProps) {
  const { t } = useLanguage();
  const isColoring = category.slug === "coloring";
  const catName = isColoring ? t.coloringData.category.name : category.name;
  const catDesc = isColoring
    ? t.coloringData.category.longDescription
    : category.longDescription;
  const catSkills = isColoring
    ? t.coloringData.category.skills
    : category.skills;

  return (
    <div>
      <PageBanner
        eyebrow={t.pages.categoryDetail.eyebrow}
        title={catName}
        description={catDesc}
        emoji={category.emoji}
        tone={category.tone}
        breadcrumbs={[
          { label: t.pages.categories.breadcrumb, href: "/categories" },
          { label: catName },
        ]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-amber-100 bg-white p-6 kiddo-shadow">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={category.tone}>
                  {t.cards.ageLabel(category.ageGroup)}
                </Badge>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-600">
                  <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <span>
                    {t.pages.categoryDetail.templatesCount(coloringPages.length)}
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {catSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Button href="/coloring" variant="primary" size="sm">
              {t.pages.categoryDetail.openStudio}
            </Button>
          </div>

          {coloringPages.length > 0 && (
            <div>
              <SectionHeader
                title={t.pages.categoryDetail.templatesTitle}
                description={t.pages.categoryDetail.templatesDesc}
                actionLabel={t.home.coloringAction}
                actionHref="/coloring"
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {coloringPages.map((page) => (
                  <ColoringCard key={page.id} page={page} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
