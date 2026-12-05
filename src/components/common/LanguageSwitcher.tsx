"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n/types";
import { cn } from "@/lib/utils";

const options: { code: Language; short: string; label: string }[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "gu", short: "ગુજ", label: "ગુજરાતી" },
  { code: "hi", short: "हिं", label: "हिन्दी" },
];

interface LanguageSwitcherProps {
  compact?: boolean;
  fullLabels?: boolean;
  className?: string;
}

export function LanguageSwitcher({
  compact = false,
  fullLabels = false,
  className,
}: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Select Language"
      className={cn(
        "inline-flex items-center gap-1 rounded-2xl border-2 border-amber-200 bg-white p-1 shadow-xs",
        className
      )}
    >
      {!compact && (
        <Globe
          className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-amber-600 shrink-0 hidden sm:block"
          aria-hidden="true"
        />
      )}
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            title={opt.label}
            className={cn(
              "rounded-xl px-2.5 py-1 font-display text-xs font-extrabold transition-all cursor-pointer",
              active
                ? "bg-rose-500 text-white shadow-xs"
                : "text-slate-600 hover:bg-amber-50 hover:text-slate-900"
            )}
          >
            {fullLabels ? opt.label : opt.short}
          </button>
        );
      })}
    </div>
  );
}
