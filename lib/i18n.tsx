"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "km" | "en";

const KEY = "eroxii:lang";

type LangState = {
  lang:    Lang;
  setLang: (l: Lang) => void;
};

const LangContext = createContext<LangState>({ lang: "km", setLang: () => {} });

// Khmer first, English on request; the choice is remembered on this browser for every page.
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("km");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "km" || saved === "en") setLang(saved);
    } catch {
      /* storage unavailable: stay in Khmer */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* not remembered */
    }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

// pick returns the text of the current language from a { km, en } pair.
export function usePick() {
  const { lang } = useLang();
  return <T,>(pair: { km: T; en: T }) => pair[lang];
}
