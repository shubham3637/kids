import type { ThemeTone } from "@/types/content";

export interface ToneStyle {
  bgSoft: string;
  bgCard: string;
  border: string;
  badgeBg: string;
  badgeText: string;
  accentText: string;
  buttonBg: string;
  ring: string;
  hex: string;
}

export const toneStyles: Record<ThemeTone, ToneStyle> = {
  coral: {
    bgSoft: "bg-rose-50",
    bgCard: "bg-gradient-to-br from-rose-50 via-white to-orange-50/70",
    border: "border-rose-200/80",
    badgeBg: "bg-rose-100",
    badgeText: "text-rose-700",
    accentText: "text-rose-600",
    buttonBg: "bg-rose-500 hover:bg-rose-600 text-white",
    ring: "focus-visible:ring-rose-400",
    hex: "#FF6B6B",
  },
  sky: {
    bgSoft: "bg-sky-50",
    bgCard: "bg-gradient-to-br from-sky-50 via-white to-cyan-50/70",
    border: "border-sky-200/80",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-700",
    accentText: "text-sky-600",
    buttonBg: "bg-sky-500 hover:bg-sky-600 text-white",
    ring: "focus-visible:ring-sky-400",
    hex: "#38BDF8",
  },
  mint: {
    bgSoft: "bg-emerald-50",
    bgCard: "bg-gradient-to-br from-emerald-50 via-white to-teal-50/70",
    border: "border-emerald-200/80",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-700",
    accentText: "text-emerald-600",
    buttonBg: "bg-emerald-500 hover:bg-emerald-600 text-white",
    ring: "focus-visible:ring-emerald-400",
    hex: "#10B981",
  },
  sunny: {
    bgSoft: "bg-amber-50",
    bgCard: "bg-gradient-to-br from-amber-50 via-white to-yellow-50/70",
    border: "border-amber-200/80",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-800",
    accentText: "text-amber-600",
    buttonBg: "bg-amber-500 hover:bg-amber-600 text-slate-900",
    ring: "focus-visible:ring-amber-400",
    hex: "#F59E0B",
  },
  lavender: {
    bgSoft: "bg-violet-50",
    bgCard: "bg-gradient-to-br from-violet-50 via-white to-purple-50/70",
    border: "border-violet-200/80",
    badgeBg: "bg-violet-100",
    badgeText: "text-violet-700",
    accentText: "text-violet-600",
    buttonBg: "bg-violet-500 hover:bg-violet-600 text-white",
    ring: "focus-visible:ring-violet-400",
    hex: "#8B5CF6",
  },
  peach: {
    bgSoft: "bg-orange-50",
    bgCard: "bg-gradient-to-br from-orange-50 via-white to-amber-50/70",
    border: "border-orange-200/80",
    badgeBg: "bg-orange-100",
    badgeText: "text-orange-700",
    accentText: "text-orange-600",
    buttonBg: "bg-orange-500 hover:bg-orange-600 text-white",
    ring: "focus-visible:ring-orange-400",
    hex: "#FB923C",
  },
};

export function getToneStyle(tone: ThemeTone): ToneStyle {
  return toneStyles[tone] ?? toneStyles.sky;
}
