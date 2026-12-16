"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { Language } from "@/types/academy";
import { TRANSLATIONS } from "@/data/translations";

const LANG_KEY = "msta-lang";
const LANG_EVENT = "msta-lang-change";

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLangSnapshot(): Language {
  const saved = window.localStorage.getItem(LANG_KEY);
  return saved === "en" ? "en" : "bn";
}

function getLangServerSnapshot(): Language {
  return "bn";
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (typeof TRANSLATIONS)["en"] | (typeof TRANSLATIONS)["bn"];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  const setLang = (next: Language) => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(LANG_KEY, next);
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  const toggleLang = () => setLang(lang === "en" ? "bn" : "en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
