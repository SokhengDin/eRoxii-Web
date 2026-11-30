"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "km" | "en";

const KEY   = "eroxii:lang";
const EVENT = "eroxii:lang";

type LangState = {
  lang:    Lang;
  setLang: (l: Lang) => void;
};

const LangContext = createContext<LangState>({ lang: "km", setLang: () => {} });

// The language lives in localStorage, read through useSyncExternalStore: Khmer on the server and on a
// first visit, the saved choice afterwards, and every page follows a change at once.
// chosen: this visit's choice, used when storage is blocked (private mode, disabled cookies).
let chosen: Lang | null = null;

function readLang(): Lang {
  if (chosen) return chosen;
  try {
    return localStorage.getItem(KEY) === "en" ? "en" : "km";
  } catch {
    return "km";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "km" as Lang);

  const setLang = useCallback((l: Lang) => {
    chosen = l;
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* not remembered: the page still switches for this visit */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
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
