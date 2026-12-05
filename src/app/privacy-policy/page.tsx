import type { Metadata } from "next";
import { PrivacyPageView } from "@/components/common/PublicPageViews";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "KiddoLearn Privacy Policy — learn how we protect children's privacy with zero accounts, zero tracking, and static-first delivery.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPageView />;
}
