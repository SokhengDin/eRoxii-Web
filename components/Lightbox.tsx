"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

import { usePick } from "@/lib/i18n";

// Lightbox: one screen at full size over the page. Esc or the close button closes it.
export function Lightbox({ src, alt, onClose }: { src: string | null; alt: string; onClose: () => void }) {
  const pick = usePick();

  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [src, onClose]);

  if (!src) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={alt} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-2 sm:p-4 overscroll-contain touch-pinch-zoom" onClick={onClose}>
      <button
        type="button"
        onClick={onClose}
        aria-label={pick({ km: "បិទ", en: "Close" })}
        className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-white text-ink shadow"
      >
        <X className="size-5" />
      </button>
      <img src={src} alt={alt} decoding="async" className="max-h-full max-w-full rounded-lg bg-white shadow-2xl" onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
