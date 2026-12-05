"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  const { t } = useLanguage();

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-2xl",
        className
      )}
      aria-label="KiddoLearn Home"
    >
      <span className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-400 shadow-md shadow-rose-500/20 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
        <Image
          src="/icons/kiddolearn-logo.svg"
          alt="KiddoLearn smiling star logo"
          width={36}
          height={36}
          className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          Kiddo<span className="text-rose-500">Learn</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[11px] sm:text-xs font-semibold text-slate-500">
            {t.nav.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
