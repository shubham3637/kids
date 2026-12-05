import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeContentSections } from "@/components/home/HomeContentSections";
import { ParentFriendlySection } from "@/components/home/ParentFriendlySection";
import { PlayfulToyBoxSection } from "@/components/home/PlayfulToyBoxSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { contentService } from "@/services/contentService";

export default async function HomePage() {
  const { categories, featuredColoring } = await contentService.getHomeOverview();

  return (
    <div>
      <HeroSection />
      <PlayfulToyBoxSection />
      <HomeContentSections
        categories={categories}
        featuredColoring={featuredColoring}
      />
      <AnimateOnScroll>
        <WhyChooseSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <ParentFriendlySection />
      </AnimateOnScroll>
    </div>
  );
}
