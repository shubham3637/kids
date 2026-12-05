import type { Metadata } from "next";
import {
  Montserrat,
  Noto_Sans_Devanagari,
  Noto_Sans_Gujarati,
} from "next/font/google";
import type { ReactNode } from "react";
import { LanguageWelcomeModal } from "@/components/common/LanguageWelcomeModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const notoGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-gujarati",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "kids learning platform",
    "kids coloring pages",
    "gujarati kids coloring",
    "hindi kids coloring",
    "printable coloring for kids",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${notoGujarati.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen flex flex-col overflow-x-hidden bg-[#FFFDF7] text-slate-900 antialiased">
        <LanguageProvider>
          <LanguageWelcomeModal />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
