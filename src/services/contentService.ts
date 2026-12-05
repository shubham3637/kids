import { categoriesData } from "@/data/categories";
import { coloringPagesData } from "@/data/coloring";
import type { Category, ColoringPage, HomeOverviewData } from "@/types/content";

/**
 * Static-first content service layer.
 * Currently focused on the Coloring category while keeping a modular interface
 * ready for future categories, APIs, or CMS integration.
 */
export const contentService = {
  async getCategories(): Promise<Category[]> {
    return categoriesData;
  },

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return categoriesData.find((c) => c.slug === slug);
  },

  async getColoringPages(): Promise<ColoringPage[]> {
    return coloringPagesData;
  },

  async getFeaturedColoringPages(limit = 6): Promise<ColoringPage[]> {
    return coloringPagesData.filter((c) => c.featured).slice(0, limit);
  },

  async getColoringByCategory(categorySlug: string): Promise<ColoringPage[]> {
    return coloringPagesData.filter((c) => c.categorySlug === categorySlug);
  },

  async getHomeOverview(): Promise<HomeOverviewData> {
    const [categories, featuredColoring] = await Promise.all([
      this.getCategories(),
      this.getFeaturedColoringPages(6),
    ]);

    return {
      categories,
      featuredColoring,
    };
  },
};
