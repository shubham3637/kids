"use client";

import { useEffect } from "react";
import { Globe, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n/types";
import { cn } from "@/lib/utils";

interface LanguageOptionCard {
  code: Language;
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  cardClass: string;
  badgeClass: string;
  ctaClass: string;
}

const languageOptions: LanguageOptionCard[] = [
  {
    code: "en",
    badge: "A",
    title: "English",
    subtitle: "Color & explore in English",
    cta: "Start in English →",
    cardClass:
      "from-sky-50 via-white to-cyan-50/70 border-sky-200 hover:border-sky-400",
    badgeClass: "bg-sky-500 text-white border-sky-700",
    ctaClass: "bg-sky-500 text-white border-sky-700",
  },
  {
    code: "gu",
    badge: "અ",
    title: "ગુજરાતી",
    subtitle: "ગુજરાતીમાં રંગ પૂરો અને મજા કરો",
    cta: "ગુજરાતીમાં શરૂ કરો →",
    cardClass:
      "from-rose-50 via-white to-orange-50/70 border-rose-200 hover:border-rose-400",
    badgeClass: "bg-rose-500 text-white border-rose-700",
    ctaClass: "bg-rose-500 text-white border-rose-700",
  },
  {
    code: "hi",
    badge: "अ",
    title: "हिन्दी",
    subtitle: "हिन्दी में रंग भरें और मज़ा करें",
    cta: "हिन्दी में शुरू करें →",
    cardClass:
      "from-amber-50 via-white to-yellow-50/70 border-amber-200 hover:border-amber-400",
    badgeClass: "bg-amber-400 text-slate-900 border-amber-600",
    ctaClass: "bg-amber-400 text-slate-900 border-amber-600",
  },
];

export function LanguageWelcomeModal() {
  const { hasChosenLanguage, setLang } = useLanguage();

  useEffect(() => {
    if (hasChosenLanguage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [hasChosenLanguage]);

  if (hasChosenLanguage) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-lang-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 sm:p-6 backdrop-blur-xs"
    >
      <div className="animate-pop-3d relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-[2rem] border-2 border-b-[8px] border-amber-200 bg-[#FFFDF7] p-5 sm:p-8 shadow-2xl">
        {/* Top cheerful header */}
        <div className="text-center space-y-3 mb-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-b-[5px] border-amber-300 bg-gradient-to-br from-amber-300 via-orange-300 to-rose-400 text-white shadow-lg animate-bounce-pop">
            <Globe className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold text-amber-800">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>Welcome to KiddoLearn 🎨</span>
          </div>

          <h2
            id="welcome-lang-title"
            className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900"
          >
            Choose Your Language
          </h2>
          <p className="text-xs sm:text-sm font-bold text-slate-600">
            તમારી ભાષા પસંદ કરો • अपनी भाषा चुनें
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Your choice will be saved automatically. You can always change your
            language anytime from the top navigation bar.
          </p>
        </div>

        {/* 3 Language Selection Cards */}
        <div className="grid gap-3.5 sm:grid-cols-3">
          {languageOptions.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLang(opt.code)}
              className={cn(
                "group flex flex-col items-center justify-between rounded-3xl border-2 border-b-[6px] bg-gradient-to-b p-4 sm:p-5 text-center kiddo-shadow transition-all duration-200 hover:-translate-y-1 active:translate-y-[2px] cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-rose-400",
                opt.cardClass
              )}
            >
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-b-[5px] font-display text-2xl font-extrabold shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3",
                    opt.badgeClass
                  )}
                >
                  {opt.badge}
                </span>

                <span className="font-display text-xl font-extrabold text-slate-900">
                  {opt.title}
                </span>
                <span className="mt-1 text-xs font-semibold text-slate-600 leading-snug">
                  {opt.subtitle}
                </span>
              </div>

              <span
                className={cn(
                  "mt-4 inline-flex w-full items-center justify-center rounded-2xl border-b-[4px] px-3 py-2 font-display text-xs font-extrabold shadow-sm",
                  opt.ctaClass
                )}
              >
                {opt.cta}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
