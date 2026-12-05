import type { Metadata } from "next";
import { ContactPageView } from "@/components/common/PublicPageViews";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with KiddoLearn for parent feedback, classroom suggestions, or child safety questions.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
