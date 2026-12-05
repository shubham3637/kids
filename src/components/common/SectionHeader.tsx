import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4 mb-8 sm:mb-10",
        isCentered
          ? "items-center text-center max-w-2xl mx-auto"
          : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className={cn("space-y-2", isCentered ? "max-w-2xl" : "max-w-2xl")}>
        {eyebrow && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-800">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {title}
        </h2>
        {description && (
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-2xl border-2 border-slate-200 bg-white px-5 py-2.5 font-display text-sm font-bold text-slate-800 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
