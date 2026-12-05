"use client";

import Link from "next/link";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { Tilt3DCard } from "@/components/common/Tilt3DCard";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const coloringShortcuts = [
  {
    key: "superhero" as const,
    href: "/coloring?template=super-kid-city-hero",
    emoji: "🦸",
    style: "from-rose-50 to-orange-50 border-rose-200 text-rose-700",
    badge: "bg-rose-500 text-white",
    anim: "animate-bounce-pop",
  },
  {
    key: "safari" as const,
    href: "/coloring?template=happy-jungle-safari",
    emoji: "🦁",
    style: "from-emerald-50 to-teal-50 border-emerald-200 text-emerald-700",
    badge: "bg-emerald-500 text-white",
    anim: "animate-float-slow",
  },
  {
    key: "robot" as const,
    href: "/coloring?template=mega-cartoon-robot-lab",
    emoji: "🤖",
    style: "from-sky-50 to-cyan-50 border-sky-200 text-sky-700",
    badge: "bg-sky-500 text-white",
    anim: "animate-wiggle-playful",
  },
  {
    key: "unicorn" as const,
    href: "/coloring?template=magical-unicorn-meadow",
    emoji: "🦄",
    style: "from-violet-50 to-purple-50 border-violet-200 text-violet-700",
    badge: "bg-violet-500 text-white",
    anim: "animate-bounce-pop",
  },
  {
    key: "pirate" as const,
    href: "/coloring?template=cartoon-pirate-ship-voyage",
    emoji: "🏴‍☠️",
    style: "from-amber-50 to-yellow-50 border-amber-200 text-amber-800",
    badge: "bg-amber-400 text-slate-900",
    anim: "animate-float-slow",
  },
];

export function PlayfulToyBoxSection() {
  const { t } = useLanguage();

  return (
    <section className="-mt-6 sm:-mt-8 relative z-20 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {coloringShortcuts.map((item, idx) => {
            const copy = t.toyBox.items[item.key];
            return (
              <AnimateOnScroll
                key={item.key}
                delayMs={idx * 75}
                className={
                  idx === coloringShortcuts.length - 1
                    ? "col-span-2 sm:col-span-1"
                    : undefined
                }
              >
                <Tilt3DCard maxTilt={10}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex h-full flex-col items-center justify-center rounded-3xl border-2 border-b-[6px] bg-gradient-to-b p-5 text-center kiddo-shadow transition-all",
                      item.style
                    )}
                  >
                    <div
                      className={cn(
                        "mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white bg-white text-4xl shadow-md transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6",
                        item.anim
                      )}
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                      {copy.title}
                    </h2>
                    <p className="mt-1 text-xs font-bold text-slate-500">
                      {copy.subtitle}
                    </p>
                    <span
                      className={cn(
                        "mt-3 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-sm transition-transform group-hover:scale-105",
                        item.badge
                      )}
                    >
                      {t.toyBox.paintNow}
                    </span>
                  </Link>
                </Tilt3DCard>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
