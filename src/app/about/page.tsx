import type { Metadata } from "next";
import { AboutPageView } from "@/components/common/PublicPageViews";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about KiddoLearn's mission to make creative coloring free, playful, ad-free, and accessible for children aged 3–10.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
