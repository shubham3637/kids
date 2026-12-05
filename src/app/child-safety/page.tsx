import type { Metadata } from "next";
import { ChildSafetyPageView } from "@/components/common/PublicPageViews";

export const metadata: Metadata = {
  title: "Child Safety",
  description:
    "Our Child Safety Promise: ad-free, distraction-free, no chat, no logins, and age-appropriate creative design.",
};

export default function ChildSafetyPage() {
  return <ChildSafetyPageView />;
}
