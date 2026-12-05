"use client";

import { Suspense } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { ColoringStudio } from "@/features/coloring/ColoringStudio";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ColoringPage } from "@/types/content";

export function ColoringPageClient({ pages }: { pages: ColoringPage[] }) {
  const { t } = useLanguage();

  return (
    <div>
      <div className="no-print">
        <PageBanner
          eyebrow={t.pages.coloring.eyebrow}
          title={t.pages.coloring.title}
          description={t.pages.coloring.description}
          emoji="🎨"
          tone="lavender"
          breadcrumbs={[{ label: t.pages.coloring.breadcrumb }]}
        />
      </div>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl border-2 border-violet-100 bg-white p-10 text-center font-display text-lg font-bold text-slate-500">
                {t.pages.coloring.loading}
              </div>
            }
          >
            <ColoringStudio pages={pages} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
