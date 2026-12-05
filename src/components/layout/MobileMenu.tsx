"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import type { NavItem } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  items: NavItem[];
}

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
        className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border-2 border-b-4 border-slate-200 bg-white text-slate-800 transition-colors hover:border-rose-300 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer"
      >
        {open ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[64px] z-40 bg-slate-900/20 backdrop-blur-[2px]"
          />

          <div className="fixed inset-x-3 top-[70px] z-50 max-h-[calc(100dvh-86px)] overflow-y-auto rounded-3xl border-2 border-b-[6px] border-amber-200 bg-white p-4 sm:p-5 shadow-2xl space-y-4">
            <div className="flex justify-center">
              <LanguageSwitcher fullLabels />
            </div>

            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 gap-1.5">
              {items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-base font-bold transition-colors",
                      active
                        ? "bg-rose-500 text-white shadow-sm"
                        : "text-slate-700 hover:bg-amber-50 hover:text-slate-900"
                    )}
                  >
                    <span>{item.label}</span>
                    <Sparkles className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <Link
                href="/child-safety"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:text-emerald-800"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.kidSafePromise}</span>
              </Link>
              <Link
                href="/coloring"
                onClick={() => setOpen(false)}
                className="rounded-xl border-b-4 border-amber-600 bg-amber-400 px-4 py-2 font-display text-sm font-bold text-slate-900 hover:bg-amber-300"
              >
                {t.nav.startColoring}
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
