import type { Metadata } from "next";
import { ColoringPageClient } from "@/features/coloring/ColoringPageClient";
import { contentService } from "@/services/contentService";

export const metadata: Metadata = {
  title: "Coloring Pages Studio",
  description:
    "Color big cartoon superheroes, jungle animals, robots, unicorns, pirate ships, and trains online or print them for free!",
};

export default async function ColoringPagesPage() {
  const pages = await contentService.getColoringPages();
  return <ColoringPageClient pages={pages} />;
}
