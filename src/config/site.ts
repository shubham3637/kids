export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const siteConfig = {
  name: "KiddoLearn",
  tagline: "Learn, Play & Grow Together!",
  description:
    "A joyful, safe, and 100% free kids creative coloring platform with interactive tap-to-paint illustrations and printable coloring pages for ages 3–10.",
  ageRange: "3–10 Years",
  contactEmail: "hello@kiddolearn.example",
  parentSafetyEmail: "safety@kiddolearn.example",
  mainNav: [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    { label: "Coloring Studio", href: "/coloring" },
    { label: "About Us", href: "/about" },
    { label: "Child Safety", href: "/child-safety" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  footerLinks: {
    learning: [
      { label: "All Categories", href: "/categories" },
      { label: "Coloring Category", href: "/categories/coloring" },
      { label: "Coloring Studio", href: "/coloring" },
    ] satisfies NavItem[],
    company: [
      { label: "About KiddoLearn", href: "/about" },
      { label: "Child Safety Promise", href: "/child-safety" },
      { label: "Contact Us", href: "/contact" },
    ] satisfies NavItem[],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Child Safety", href: "/child-safety" },
    ] satisfies NavItem[],
  },
  trustBadges: [
    { label: "100% Free Forever", detail: "No paywalls or hidden fees" },
    { label: "Zero Ads & Safe", detail: "Kid-safe calm environment" },
    { label: "No Account Needed", detail: "Color right away" },
    { label: "Ages 3–10", detail: "Creative rainbow fun" },
  ],
} as const;
