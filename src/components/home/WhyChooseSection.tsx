"use client";

import { HeartHandshake, Palette, ShieldCheck, Smile, Sparkles, WifiOff } from "lucide-react";
import { Card } from "@/components/common/Card";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ThemeTone } from "@/types/content";

const reasonMeta: { tone: ThemeTone; icon: typeof Sparkles }[] = [
  { tone: "coral", icon: Smile },
  { tone: "sunny", icon: Sparkles },
  { tone: "mint", icon: ShieldCheck },
  { tone: "lavender", icon: Palette },
  { tone: "sky", icon: HeartHandshake },
  { tone: "peach", icon: WifiOff },
];

export function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#FFFDF7] via-amber-50/40 to-[#FFFDF7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.whyChoose.eyebrow}
          title={t.whyChoose.title}
          description={t.whyChoose.description}
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyChoose.reasons.map((reason, idx) => {
            const meta = reasonMeta[idx] ?? reasonMeta[0];
            const Icon = meta.icon;
            return (
              <Card key={reason.title} tone={meta.tone} className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white bg-white shadow-sm">
                  <Icon className="h-6 w-6 text-slate-800" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {reason.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
