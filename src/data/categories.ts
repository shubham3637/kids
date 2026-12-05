import type { Category } from "@/types/content";

export const categoriesData: Category[] = [
  {
    id: "cat-coloring",
    slug: "coloring",
    name: "Coloring",
    shortName: "Coloring",
    description:
      "Paint dinosaurs, space rockets, butterflies, castles, ocean whales, and yummy fruits in our rainbow coloring studio.",
    longDescription:
      "Spark creativity and fine motor skills with KiddoLearn's Coloring Studio! Children pick bright rainbow crayons to paint playful illustrations online or print crisp outlines to color with real crayons at home.",
    emoji: "🎨",
    iconName: "Palette",
    tone: "lavender",
    ageGroup: "3-10",
    skills: ["Color Creativity", "Fine Motor Control", "Focus & Patience"],
    featured: true,
    activityCount: 12,
    illustration: "/images/cat-colors.svg",
  },
];
