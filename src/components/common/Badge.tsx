import type { ReactNode } from "react";
import { getToneStyle } from "@/config/theme";
import { cn } from "@/lib/utils";
import type { ThemeTone } from "@/types/content";

interface BadgeProps {
  children: ReactNode;
  tone?: ThemeTone;
  className?: string;
}

export function Badge({ children, tone = "sky", className }: BadgeProps) {
  const style = getToneStyle(tone);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide",
        style.badgeBg,
        style.badgeText,
        className
      )}
    >
      {children}
    </span>
  );
}
