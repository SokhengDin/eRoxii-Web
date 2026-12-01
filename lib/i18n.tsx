"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

export type Lang = "km" | "en";

const KEY = "eroxii:lang";

type LangState = {
  lang:    Lang;
  setLang: (l: Lang) => void;
};

const LangContext = createContext<LangState>({ lang: "km", setLang: () => {} });

// The language comes from the address: Khmer at /, /parking, /truck and English under /en.
// Each language is a real page that search engines can index, and a link always opens in the
// language it was shared in.

// localized: the same page in another language ("/parking#day" -> "/en/parking#day").
export function localized(path: string, lang: Lang): string {
  const [base, hash = ""] = path.split("#");
  const bare = base.replace(/^\/en(?=\/|$)/, "") || "/";
  const out  = lang === "en" ? (bare === "/" ? "/en" : `/en${bare}`) : bare;
  return hash ? `${out}#${hash}` : out;
}

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const router = useRouter();
  const path   = usePathname();

  const setLang = useCallback((l: Lang) => {
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* not remembered: the switch still works */
    }
    router.push(localized(path + window.location.hash, l), { scroll: false });
  }, [router, path]);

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

// useHref: a site link in the current language.
export function useHref() {
  const { lang } = useLang();
  return (path: string) => localized(path, lang);
}
