import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryDetailView } from "@/components/learning/CategoryDetailView";
import { contentService } from "@/services/contentService";

interface CategoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = await contentService.getCategories();
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await contentService.getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: `${category.name} Activities`,
    description: category.longDescription,
  };
}

export default async function CategoryDetailPage({
  params,
}: CategoryDetailPageProps) {
  const { slug } = await params;
  const category = await contentService.getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const coloringPages = await contentService.getColoringByCategory(category.slug);

  return (
    <CategoryDetailView category={category} coloringPages={coloringPages} />
  );
}
