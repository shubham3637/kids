"use client";

import { CategoryCard } from "@/components/learning/CategoryCard";
import { PageBanner } from "@/components/layout/PageBanner";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Category } from "@/types/content";

export function CategoriesPageView({ categories }: { categories: Category[] }) {
  const { t } = useLanguage();

  return (
    <div>
      <PageBanner
        eyebrow={t.pages.categories.eyebrow}
        title={t.pages.categories.title}
        description={t.pages.categories.description}
        emoji="🎨"
        tone="lavender"
        breadcrumbs={[{ label: t.pages.categories.breadcrumb }]}
      />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
