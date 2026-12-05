export type AgeGroup = "3-5" | "3-7" | "5-7" | "5-10" | "7-10" | "3-10";

export type ThemeTone =
  | "coral"
  | "sky"
  | "mint"
  | "sunny"
  | "lavender"
  | "peach";

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  emoji: string;
  iconName: string;
  tone: ThemeTone;
  ageGroup: AgeGroup;
  skills: string[];
  featured: boolean;
  activityCount: number;
  illustration: string;
}

export type ColoringTemplateId =
  | "friendly-dino"
  | "happy-rocket"
  | "butterfly-garden"
  | "sunny-castle"
  | "ocean-whale"
  | "fruit-basket"
  | "cartoon-superhero-kid"
  | "cartoon-jungle-safari"
  | "cartoon-robot-workshop"
  | "cartoon-unicorn-meadow"
  | "cartoon-pirate-ship"
  | "cartoon-train-express";

export interface ColoringPage {
  id: string;
  slug: string;
  title: string;
  description: string;
  categorySlug: string;
  ageGroup: AgeGroup;
  tone: ThemeTone;
  emoji: string;
  featured: boolean;
  isBigCartoon?: boolean;
  templateId: ColoringTemplateId;
  suggestedColors: string[];
}

export interface HomeOverviewData {
  categories: Category[];
  featuredColoring: ColoringPage[];
}
