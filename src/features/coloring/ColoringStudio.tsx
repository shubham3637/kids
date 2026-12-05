"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eraser, Palette, Printer, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/common/Button";
import { CartoonTemplates } from "@/features/coloring/CartoonTemplates";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import type { ColoringPage } from "@/types/content";

const crayonPalette = [
  { name: "Berry Red", hex: "#FF595E" },
  { name: "Sunny Yellow", hex: "#FFCA3A" },
  { name: "Mint Green", hex: "#8AC926" },
  { name: "Ocean Blue", hex: "#1982C4" },
  { name: "Grape Purple", hex: "#6A4C93" },
  { name: "Tangerine", hex: "#FF924C" },
  { name: "Bubblegum Pink", hex: "#FF70A6" },
  { name: "Sky Cyan", hex: "#38BDF8" },
  { name: "Warm Brown", hex: "#A47148" },
  { name: "Apricot Peach", hex: "#FDBA74" },
  { name: "Emerald Teal", hex: "#14B8A6" },
  { name: "Silver Gray", hex: "#CBD5E1" },
  { name: "Charcoal", hex: "#334155" },
  { name: "White Eraser", hex: "#FFFFFF" },
];

interface ColoringStudioProps {
  pages: ColoringPage[];
  initialSlug?: string;
}

export function ColoringStudio({ pages, initialSlug }: ColoringStudioProps) {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const resolvedInitial = searchParams.get("template") ?? initialSlug;
  const initialIndex = Math.max(
    0,
    pages.findIndex((p) => p.slug === resolvedInitial)
  );
  const [activeSlug, setActiveSlug] = useState(
    pages[initialIndex]?.slug ?? pages[0]?.slug
  );
  const [activeColor, setActiveColor] = useState(crayonPalette[0].hex);
  const [fillsByTemplate, setFillsByTemplate] = useState<
    Record<string, Record<string, string>>
  >({});

  const activePage = pages.find((p) => p.slug === activeSlug) ?? pages[0];
  const activeLocalized = t.coloringData.pages[activePage.slug];
  const currentFills = fillsByTemplate[activePage.templateId] ?? {};

  function colorPart(partId: string) {
    setFillsByTemplate((prev) => ({
      ...prev,
      [activePage.templateId]: {
        ...(prev[activePage.templateId] ?? {}),
        [partId]: activeColor,
      },
    }));
  }

  function clearCanvas() {
    setFillsByTemplate((prev) => ({
      ...prev,
      [activePage.templateId]: {},
    }));
  }

  const getFill = (partId: string) => currentFills[partId] ?? "#FFFFFF";

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Template Picker */}
      <div className="no-print flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {pages.map((page) => {
          const isActive = page.slug === activePage.slug;
          const localizedTitle = t.coloringData.pages[page.slug]?.title ?? page.title;
          return (
            <button
              key={page.id}
              type="button"
              onClick={() => setActiveSlug(page.slug)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-2xl border-2 px-3.5 py-2 sm:px-4 sm:py-2.5 font-display text-xs sm:text-sm font-bold transition-all cursor-pointer",
                isActive
                  ? "border-violet-500 bg-violet-500 text-white shadow-md"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50"
              )}
            >
              <span aria-hidden="true">{page.emoji}</span>
              <span>{localizedTitle}</span>
              {page.isBigCartoon && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase",
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-amber-100 text-amber-800"
                  )}
                >
                  {t.studio.bigBadge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:gap-8 lg:grid-cols-12 items-start">
        {/* Big Interactive Canvas */}
        <div className="order-2 lg:order-1 lg:col-span-9">
          <div className="print-sheet rounded-3xl border-2 border-violet-200 bg-white p-3.5 sm:p-6 lg:p-8 kiddo-shadow space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {activeLocalized?.title ?? activePage.title}
                  </h2>
                  {activePage.isBigCartoon && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-800">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{t.studio.bigCartoonScene}</span>
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {activeLocalized?.description ?? activePage.description}
                </p>
              </div>
              <div className="no-print flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={clearCanvas}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{t.studio.reset}</span>
                </Button>
                <Button
                  size="sm"
                  variant="mint"
                  onClick={() => {
                    if (typeof window !== "undefined") window.print();
                  }}
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>{t.studio.print}</span>
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-[#FFFDF9] p-2 sm:p-5">
              <div className="mx-auto w-full max-w-4xl">
                <ColoringSvg
                  templateId={activePage.templateId}
                  getFill={getFill}
                  onSelectPart={colorPart}
                />
              </div>
            </div>

            <p className="no-print text-center text-xs font-bold text-slate-500">
              {t.studio.tip}
            </p>
          </div>
        </div>

        {/* Crayon Box Palette */}
        <div className="no-print order-1 lg:order-2 lg:col-span-3 space-y-5">
          <div className="rounded-3xl border-2 border-amber-200 bg-white p-4 sm:p-5 kiddo-shadow space-y-3 sm:space-y-4">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Palette className="h-5 w-5 text-violet-500" aria-hidden="true" />
              <span>{t.studio.crayonBoxTitle}</span>
            </h3>

            <div className="grid grid-cols-7 sm:grid-cols-2 lg:grid-cols-2 gap-2">
              {crayonPalette.map((crayon) => {
                const selected = activeColor === crayon.hex;
                const crayonLabel = t.studio.crayons[crayon.hex] ?? crayon.name;
                return (
                  <button
                    key={crayon.hex}
                    type="button"
                    onClick={() => setActiveColor(crayon.hex)}
                    aria-label={crayonLabel}
                    className={cn(
                      "flex items-center justify-center sm:justify-start gap-2 rounded-2xl border-2 p-1.5 sm:px-2.5 sm:py-2 text-left text-xs font-bold transition-all cursor-pointer",
                      selected
                        ? "border-slate-900 bg-slate-50 shadow-sm scale-[1.04]"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    )}
                  >
                    <span
                      className="h-7 w-7 sm:h-5 sm:w-5 shrink-0 rounded-full border border-slate-300 shadow-inner"
                      style={{ backgroundColor: crayon.hex }}
                    />
                    <span className="hidden sm:inline text-slate-800 truncate">
                      {crayonLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-500 mb-2">
                {t.studio.suggestedColors}
              </p>
              <div className="flex flex-wrap gap-2">
                {activePage.suggestedColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setActiveColor(hex)}
                    aria-label={`Select suggested color ${hex}`}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 shadow-sm transition-transform hover:scale-110 cursor-pointer",
                      activeColor === hex ? "border-slate-900 scale-110" : "border-white"
                    )}
                    style={{ backgroundColor: hex }}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setActiveColor("#FFFFFF")}
                  aria-label={t.studio.erase}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.studio.erase}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ColoringSvgProps {
  templateId: ColoringPage["templateId"];
  getFill: (partId: string) => string;
  onSelectPart: (partId: string) => void;
}

function ColoringSvg({ templateId, getFill, onSelectPart }: ColoringSvgProps) {
  if (
    templateId === "cartoon-superhero-kid" ||
    templateId === "cartoon-jungle-safari" ||
    templateId === "cartoon-robot-workshop" ||
    templateId === "cartoon-unicorn-meadow" ||
    templateId === "cartoon-pirate-ship" ||
    templateId === "cartoon-train-express"
  ) {
    return (
      <CartoonTemplates
        templateId={templateId}
        getFill={getFill}
        onSelectPart={onSelectPart}
      />
    );
  }

  const partProps = (id: string) => ({
    fill: getFill(id),
    stroke: "#1E293B",
    strokeWidth: 4,
    strokeLinejoin: "round" as const,
    onClick: () => onSelectPart(id),
    className: "cursor-pointer transition-opacity hover:opacity-90",
  });

  if (templateId === "happy-rocket") {
    return (
      <svg viewBox="0 0 500 380" className="w-full max-w-2xl mx-auto">
        <rect x="10" y="10" width="480" height="360" rx="24" {...partProps("sky")} />
        <circle cx="95" cy="90" r="38" {...partProps("planet")} />
        <ellipse cx="95" cy="90" rx="62" ry="14" fill="none" stroke="#1E293B" strokeWidth="4" />
        <path d="M405 65L414 86L436 89L420 104L424 126L405 115L386 126L390 104L374 89L396 86Z" {...partProps("star1")} />
        <path d="M195 215L145 275L195 265Z" {...partProps("finLeft")} />
        <path d="M305 215L355 275L305 265Z" {...partProps("finRight")} />
        <path d="M250 55C295 95 310 175 305 265H195C190 175 205 95 250 55Z" {...partProps("body")} />
        <path d="M250 55C275 80 288 108 296 132H204C212 108 225 80 250 55Z" {...partProps("nose")} />
        <circle cx="250" cy="182" r="32" {...partProps("window")} />
        <path d="M215 265L250 340L285 265Z" {...partProps("flame")} />
      </svg>
    );
  }

  if (templateId === "butterfly-garden") {
    return (
      <svg viewBox="0 0 500 380" className="w-full max-w-2xl mx-auto">
        <rect x="10" y="10" width="480" height="360" rx="24" {...partProps("bg")} />
        <ellipse cx="165" cy="145" rx="85" ry="70" {...partProps("wingTL")} />
        <ellipse cx="335" cy="145" rx="85" ry="70" {...partProps("wingTR")} />
        <ellipse cx="180" cy="245" rx="68" ry="56" {...partProps("wingBL")} />
        <ellipse cx="320" cy="245" rx="68" ry="56" {...partProps("wingBR")} />
        <circle cx="155" cy="140" r="26" {...partProps("spotL")} />
        <circle cx="345" cy="140" r="26" {...partProps("spotR")} />
        <rect x="234" y="125" width="32" height="150" rx="16" {...partProps("body")} />
        <circle cx="250" cy="102" r="24" {...partProps("head")} />
        <circle cx="242" cy="98" r="3.5" fill="#1E293B" />
        <circle cx="258" cy="98" r="3.5" fill="#1E293B" />
        <path d="M240 82C228 58 212 56 205 64" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <path d="M260 82C272 58 288 56 295 64" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (templateId === "sunny-castle") {
    return (
      <svg viewBox="0 0 500 380" className="w-full max-w-2xl mx-auto">
        <rect x="10" y="10" width="480" height="360" rx="24" {...partProps("sky")} />
        <circle cx="88" cy="80" r="34" {...partProps("sun")} />
        <rect x="10" y="300" width="480" height="70" rx="16" {...partProps("grass")} />
        <rect x="105" y="155" width="75" height="155" {...partProps("towerL")} />
        <rect x="320" y="155" width="75" height="155" {...partProps("towerR")} />
        <rect x="180" y="185" width="140" height="125" {...partProps("wall")} />
        <rect x="215" y="120" width="70" height="65" {...partProps("topTower")} />
        <path d="M98 155L142 95L187 155Z" {...partProps("roofL")} />
        <path d="M313 155L357 95L402 155Z" {...partProps("roofR")} />
        <path d="M208 120L250 62L292 120Z" {...partProps("roofMid")} />
        <path d="M222 310V250C222 232 278 232 278 250V310Z" {...partProps("door")} />
      </svg>
    );
  }

  if (templateId === "ocean-whale") {
    return (
      <svg viewBox="0 0 500 380" className="w-full max-w-2xl mx-auto">
        <rect x="10" y="10" width="480" height="360" rx="24" {...partProps("water")} />
        <circle cx="170" cy="88" r="18" {...partProps("b1")} />
        <circle cx="215" cy="65" r="24" {...partProps("b2")} />
        <circle cx="265" cy="92" r="15" {...partProps("b3")} />
        <path d="M345 225C395 190 435 160 442 185C448 205 415 232 395 240C425 248 452 268 438 286C422 302 385 272 345 252Z" {...partProps("tail")} />
        <path d="M85 235C85 160 165 132 245 142C310 150 358 190 362 238C364 278 310 296 220 296C135 296 85 272 85 235Z" {...partProps("whaleBody")} />
        <path d="M104 252C125 282 225 290 278 272C250 250 165 246 104 252Z" {...partProps("belly")} />
        <circle cx="145" cy="212" r="7" fill="#1E293B" />
        <path d="M128 238C142 250 165 250 176 238" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (templateId === "fruit-basket") {
    return (
      <svg viewBox="0 0 500 380" className="w-full max-w-2xl mx-auto">
        <rect x="10" y="10" width="480" height="360" rx="24" {...partProps("bg")} />
        <circle cx="175" cy="170" r="48" {...partProps("apple")} />
        <circle cx="260" cy="150" r="52" {...partProps("orange")} />
        <circle cx="340" cy="175" r="46" {...partProps("plum")} />
        <path d="M165 122C175 95 205 95 202 120Z" {...partProps("leaf1")} />
        <path d="M250 98C262 72 292 75 288 100Z" {...partProps("leaf2")} />
        <path d="M115 205H385L350 322H150L115 205Z" {...partProps("basket")} />
        <rect x="102" y="185" width="296" height="28" rx="14" {...partProps("rim")} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 500 380" className="w-full max-w-2xl mx-auto">
      <rect x="10" y="10" width="480" height="360" rx="24" {...partProps("sky")} />
      <circle cx="408" cy="82" r="34" {...partProps("sun")} />
      <rect x="10" y="305" width="480" height="65" rx="16" {...partProps("grass")} />
      <path d="M195 135L222 108L238 148Z" {...partProps("plate1")} />
      <path d="M242 135L272 112L284 152Z" {...partProps("plate2")} />
      <path d="M288 150L318 134L320 175Z" {...partProps("plate3")} />
      <path d="M125 132C125 96 178 92 186 132L196 182C235 168 308 176 332 222L388 232L345 268C320 278 300 282 280 282H180C148 282 140 245 148 206L125 132Z" {...partProps("dinoBody")} />
      <ellipse cx="222" cy="238" rx="48" ry="32" {...partProps("belly")} />
      <rect x="172" y="275" width="38" height="44" rx="12" {...partProps("leg1")} />
      <rect x="262" y="275" width="38" height="44" rx="12" {...partProps("leg2")} />
      <ellipse cx="395" cy="292" rx="28" ry="36" {...partProps("egg")} />
      <circle cx="152" cy="122" r="5" fill="#1E293B" />
      <path d="M136 140C146 150 162 150 170 140" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
