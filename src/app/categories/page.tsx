import type { Metadata } from "next";
import { CategoriesPageView } from "@/components/learning/CategoriesPageView";
import { contentService } from "@/services/contentService";

export const metadata: Metadata = {
  title: "Coloring Category",
  description:
    "Explore KiddoLearn's Coloring category with free interactive tap-to-paint illustrations and printable coloring pages for kids aged 3–10.",
};

export default async function CategoriesPage() {
  const categories = await contentService.getCategories();
  return <CategoriesPageView categories={categories} />;
}
