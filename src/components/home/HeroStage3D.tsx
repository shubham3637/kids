"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function HeroStage3D() {
  const { t } = useLanguage();
  const [tilt, setTilt] = useState({ rx: 2, ry: -3 });
  const [activeCubeId, setActiveCubeId] = useState<"abc" | "123" | "art" | null>(
    null
  );
  const [poppedId, setPoppedId] = useState<string | null>(null);

  const toyCubes = [
    {
      id: "abc" as const,
      label: "ABC",
      cheer: t.hero.cubes.abcCheer,
      bgClass:
        "bg-gradient-to-br from-rose-400 to-rose-500 border-rose-700 text-white",
      positionClass: "-top-3 left-1 sm:-top-4 sm:-left-6",
      animClass: "animate-float-3d",
    },
    {
      id: "123" as const,
      label: "123",
      cheer: t.hero.cubes.numCheer,
      bgClass:
        "bg-gradient-to-br from-sky-400 to-sky-500 border-sky-700 text-white",
      positionClass: "-top-3 right-1 sm:-top-4 sm:-right-4",
      animClass: "animate-float-3d-reverse",
    },
    {
      id: "art" as const,
      label: "🎨",
      cheer: t.hero.cubes.artCheer,
      bgClass:
        "bg-gradient-to-br from-amber-300 to-amber-400 border-amber-600 text-slate-900",
      positionClass: "top-1/2 right-1 sm:-right-6 -translate-y-1/2",
      animClass: "animate-bounce-pop",
    },
  ];

  const activeCheer = activeCubeId
    ? toyCubes.find((c) => c.id === activeCubeId)?.cheer ?? t.hero.defaultCheer
    : t.hero.defaultCheer;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - y) * 10).toFixed(2)),
      ry: Number(((x - 0.5) * 12).toFixed(2)),
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 2, ry: -3 });
  }

  function handleCubeClick(id: "abc" | "123" | "art") {
    setActiveCubeId(id);
    setPoppedId(id);
    setTimeout(() => setPoppedId(null), 500);
  }

  return (
    <div
      className="relative mx-auto max-w-xl perspective-1000 pt-4 pb-2 sm:py-4"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="relative preserve-3d transition-transform duration-200 ease-out"
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 -z-10 translate-y-6 rounded-[2.5rem] bg-gradient-to-tr from-sky-300/40 via-amber-200/45 to-rose-300/40 blur-2xl"
        />

        <div className="rounded-[2rem] sm:rounded-[2.4rem] border-4 border-b-[10px] border-white bg-gradient-to-b from-white to-sky-50/60 p-2 sm:p-3 shadow-2xl shadow-sky-900/15">
          <Image
            src="/images/hero-learning.svg"
            alt="Smiling owl reading an ABC and 123 storybook under a bright rainbow with cheerful blocks"
            width={640}
            height={520}
            priority
            className="h-auto w-full rounded-[1.5rem] sm:rounded-[1.85rem]"
          />
        </div>

        {toyCubes.map((cube) => (
          <button
            key={cube.id}
            type="button"
            onClick={() => handleCubeClick(cube.id)}
            aria-label={`Interactive 3D block ${cube.label}`}
            style={{ transform: "translateZ(42px)" }}
            className={cn(
              "absolute z-20 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border-2 border-b-[5px] sm:border-b-[6px] font-display text-sm sm:text-xl font-extrabold shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer",
              cube.bgClass,
              cube.positionClass,
              cube.animClass,
              poppedId === cube.id && "scale-125 -rotate-12"
            )}
          >
            {cube.label}
          </button>
        ))}

        <div
          style={{ transform: "translateZ(50px)" }}
          className="animate-float-slow mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 flex items-center gap-3 rounded-2xl border-2 border-b-[5px] border-emerald-200 bg-white/95 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xl backdrop-blur-sm"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
            <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
              <span className="truncate">{activeCheer}</span>
            </p>
            <p className="text-[11px] font-semibold text-slate-500">
              {t.hero.cheerSubtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
