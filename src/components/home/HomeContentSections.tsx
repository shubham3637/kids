"use client";

import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Tilt3DCard } from "@/components/common/Tilt3DCard";
import { CategoryCard } from "@/components/learning/CategoryCard";
import { ColoringCard } from "@/components/learning/ColoringCard";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Category, ColoringPage } from "@/types/content";

interface HomeContentSectionsProps {
  categories: Category[];
  featuredColoring: ColoringPage[];
}

export function HomeContentSections({
  categories,
  featuredColoring,
}: HomeContentSectionsProps) {
  const { t } = useLanguage();

  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow={t.home.categoryEyebrow}
              title={t.home.categoryTitle}
              description={t.home.categoryDescription}
              actionLabel={t.home.categoryAction}
              actionHref="/categories"
            />
          </AnimateOnScroll>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, idx) => (
              <AnimateOnScroll key={category.id} delayMs={idx * 60}>
                <Tilt3DCard maxTilt={7}>
                  <CategoryCard category={category} />
                </Tilt3DCard>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gradient-to-b from-violet-50/50 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <SectionHeader
              eyebrow={t.home.coloringEyebrow}
              title={t.home.coloringTitle}
              description={t.home.coloringDescription}
              actionLabel={t.home.coloringAction}
              actionHref="/coloring"
            />
          </AnimateOnScroll>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredColoring.map((page, idx) => (
              <AnimateOnScroll key={page.id} delayMs={idx * 70}>
                <Tilt3DCard maxTilt={7}>
                  <ColoringCard page={page} />
                </Tilt3DCard>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
