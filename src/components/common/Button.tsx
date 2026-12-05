import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "sunny" | "mint" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  onClick?: undefined;
  type?: undefined;
  disabled?: undefined;
  ariaLabel?: string;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-rose-500 text-white border-b-[5px] border-rose-700 hover:bg-rose-400 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] shadow-lg shadow-rose-500/25 focus-visible:ring-rose-400",
  secondary:
    "bg-sky-500 text-white border-b-[5px] border-sky-700 hover:bg-sky-400 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] shadow-lg shadow-sky-500/25 focus-visible:ring-sky-400",
  sunny:
    "bg-amber-400 text-slate-900 border-b-[5px] border-amber-600 hover:bg-amber-300 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] shadow-lg shadow-amber-400/30 focus-visible:ring-amber-400",
  mint: "bg-emerald-500 text-white border-b-[5px] border-emerald-700 hover:bg-emerald-400 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] shadow-lg shadow-emerald-500/25 focus-visible:ring-emerald-400",
  outline:
    "bg-white text-slate-800 border-2 border-b-[5px] border-slate-300 hover:border-sky-400 hover:bg-sky-50/70 hover:-translate-y-0.5 active:translate-y-[2px] active:border-b-[2px] focus-visible:ring-sky-400",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-2xl",
  md: "px-5 py-2.5 text-base rounded-2xl",
  lg: "px-7 py-3.5 text-lg rounded-2xl",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  ariaLabel,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-display font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
