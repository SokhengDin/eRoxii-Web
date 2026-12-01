"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";

import { usePick } from "@/lib/i18n";
import { Lightbox } from "@/components/Lightbox";
import { useShotSrc } from "@/components/Walkthrough";
import { small } from "@/lib/asset";

export type GalleryItem = { shot: string; title: { km: string; en: string }; body: { km: string; en: string } };

// Gallery: more real screens; a click opens one at full size.
export function Gallery({ items }: { items: GalleryItem[] }) {
  const pick              = usePick();
  const src               = useShotSrc();
  const [open, setOpen]   = useState<GalleryItem | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.shot}>
            <button type="button" onClick={() => setOpen(it)} className="group block w-full text-left">
              <span className="relative block overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-colors group-hover:border-blue-200">
                <img src={src(it.shot)} srcSet={`${small(src(it.shot))} 960w, ${src(it.shot)} 2160w`} sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" decoding="async" alt={pick(it.title)} width={2160} height={1350} loading="lazy" className="block aspect-[16/10] h-auto w-full bg-wash" />
                <span className="absolute right-2.5 top-2.5 inline-flex size-8 items-center justify-center rounded-lg bg-white/95 text-ink opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="size-4" aria-hidden />
                </span>
              </span>
              <span className="mt-3 block font-semibold text-ink">{pick(it.title)}</span>
              <span className="mt-0.5 block text-sm text-muted">{pick(it.body)}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox src={open ? src(open.shot) : null} alt={open ? pick(open.title) : ""} onClose={() => setOpen(null)} />
    </>
  );
}
