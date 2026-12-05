import type { Metadata } from "next";
import { TermsPageView } from "@/components/common/PublicPageViews";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Simple, family-friendly Terms & Conditions for using KiddoLearn's free interactive and printable coloring pages at home and in schools.",
};

export default function TermsPage() {
  return <TermsPageView />;
}
