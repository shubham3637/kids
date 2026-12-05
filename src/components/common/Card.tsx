import type { ReactNode } from "react";
import { getToneStyle } from "@/config/theme";
import { cn } from "@/lib/utils";
import type { ThemeTone } from "@/types/content";

interface CardProps {
  children: ReactNode;
  tone?: ThemeTone;
  interactive?: boolean;
  className?: string;
}

export function Card({
  children,
  tone,
  interactive = true,
  className,
}: CardProps) {
  const toneStyle = tone ? getToneStyle(tone) : null;

  return (
    <div
      className={cn(
        "rounded-3xl border-2 border-b-[6px] p-6 kiddo-shadow",
        toneStyle
          ? `${toneStyle.bgCard} ${toneStyle.border}`
          : "bg-white border-slate-200/80",
        interactive && "kiddo-shadow-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
