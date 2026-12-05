import { en } from "@/i18n/en";
import { gu } from "@/i18n/gu";
import { hi } from "@/i18n/hi";
import type { Language, TranslationContent } from "@/i18n/types";

export const translations: Record<Language, TranslationContent> = {
  en,
  gu,
  hi,
};

export type { Language, TranslationContent };
