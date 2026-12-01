"use client";

import { LocalLink as Link } from "@/components/LocalLink";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Languages, Mail, Menu, X } from "lucide-react";

import { localized, useLang, usePick } from "@/lib/i18n";
import { cx } from "@/components/ui";

const LINKS = [
  { href: "/#products", label: { km: "ផលិតផល", en: "Products" } },
  { href: "/parking",   label: { km: "ប្រព័ន្ធចំណត ALPR", en: "Parking ALPR" } },
  { href: "/truck",     label: { km: "តាមដានរថយន្តដឹក", en: "Truck monitoring" } },
  { href: "/solar",     label: { km: "តាមដានសូឡា", en: "Solar monitoring" } },
  { href: "/#how",      label: { km: "របៀបយើងធ្វើការ", en: "How we work" } },
  { href: "/#blog",     label: { km: "ប្លុក", en: "Blog" } },
];

export function Nav() {
  const { lang, setLang } = useLang();
  const pick              = usePick();
  const path              = usePathname();
  const [open, setOpen]   = useState(false);

  const other    = lang === "km" ? "en" : "km";
  const bare     = path.replace(/^\/en(?=\/|$)/, "") || "/";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <img src="/logo.png" alt="" className="size-8" />
          eRoxii
        </Link>

        <nav aria-label={pick({ km: "ម៉ឺនុយ", en: "Menu" })} className="mx-auto hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cx("text-sm transition-colors hover:text-ink", bare === l.href ? "font-semibold text-brand" : "text-muted")}
            >
              {pick(l.label)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {/* A real link to the same page in the other language, so search engines find both. */}
          <a
            href={localized(path, other)}
            hrefLang={other}
            lang={other}
            onClick={(e) => { e.preventDefault(); setLang(other); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-wash"
          >
            <Languages className="size-4" aria-hidden />
            {lang === "km" ? "English" : "ខ្មែរ"}
          </a>
          <Link href="/#contact" className="hidden items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 sm:inline-flex">
            <Mail className="size-4" aria-hidden />
            {pick({ km: "ទំនាក់ទំនង", en: "Contact us" })}
          </Link>
          <button
            type="button"
            aria-label={pick({ km: "បើកម៉ឺនុយ", en: "Open menu" })}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-line md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-5 py-3 md:hidden">
          {[...LINKS, { href: "/#contact", label: { km: "ទំនាក់ទំនង", en: "Contact us" } }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-sm text-ink">
              {pick(l.label)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
