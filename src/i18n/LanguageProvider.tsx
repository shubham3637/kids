"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { translations, type Language, type TranslationContent } from "@/i18n";

const STORAGE_KEY = "kiddolearn-lang";
const LANG_EVENT = "kiddolearn-lang-change";

let memoryLang: Language | null = null;

interface LanguageContextValue {
  lang: Language;
  hasChosenLanguage: boolean;
  setLang: (lang: Language) => void;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  hasChosenLanguage: true,
  setLang: () => {},
  t: translations.en,
});

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "gu" || saved === "hi") {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return memoryLang ?? "en";
}

function readHasChosenLanguage(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "gu" || saved === "hi") {
      return true;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return memoryLang !== null;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getServerLangSnapshot(): Language {
  return "en";
}

function getServerChosenSnapshot(): boolean {
  return true;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribe,
    readStoredLanguage,
    getServerLangSnapshot
  );

  const hasChosenLanguage = useSyncExternalStore(
    subscribe,
    readHasChosenLanguage,
    getServerChosenSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    memoryLang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  return (
    <LanguageContext.Provider
      value={{ lang, hasChosenLanguage, setLang, t: translations[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
