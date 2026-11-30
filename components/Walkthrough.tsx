"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useLang, usePick } from "@/lib/i18n";
import { cx } from "@/components/ui";
import { Lightbox } from "@/components/Lightbox";

const WALK_SIZES = "(min-width: 1024px) 860px, 100vw";

export type Step = {
  shot:  string;
  icon:  LucideIcon;
  who:   { km: string; en: string };
  title: { km: string; en: string };
  body:  { km: string; en: string };
};

// shotSrc: the screen in the site's language (the app was walked through in Khmer and in English).
export function useShotSrc() {
  const { lang } = useLang();
  return useCallback((name: string) => `/shots/${lang}/${name}.webp`, [lang]);
}
// shotSet: a 960 px copy for phones and the full screen for wide displays.
export function shotSet(full: string) {
  return `${full.replace(/\.webp$/, "-sm.webp")} 960w, ${full} 2160w`;
}

// Walkthrough: the steps of a day at the gate, in order, each with the real screen it produced.
export function Walkthrough({ steps }: { steps: Step[] }) {
  const pick              = usePick();
  const src               = useShotSrc();
  const [i, setI]         = useState(0);
  const [zoom, setZoom]   = useState(false);
  const listRef           = useRef<HTMLOListElement>(null);
  const step              = steps[i];

  const go = useCallback((n: number) => setI((n + steps.length) % steps.length), [steps.length]);

  // Fetch the screens next to the chosen one, so Next and Previous show them at once.
  useEffect(() => {
    for (const n of [i + 1, i - 1]) {
      const s = steps[(n + steps.length) % steps.length];
      const img = new Image();
      img.sizes  = WALK_SIZES;
      img.srcset = shotSet(src(s.shot));
    }
  }, [i, steps, src]);

  // Keep the chosen step visible in the list on small screens, where it scrolls sideways.
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-step="${i}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [i]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp")    { e.preventDefault(); go(i - 1); }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <ol
        ref={listRef}
        role="tablist"
        aria-orientation="vertical"
        aria-label={pick({ km: "ជំហាន", en: "Steps" })}
        onKeyDown={onKey}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:snap-none lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {steps.map((s, n) => {
          const on = n === i;
          return (
            <li key={s.shot} data-step={n} className="shrink-0 snap-start lg:shrink">
              <button
                type="button"
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setI(n)}
                className={cx(
                  "flex w-60 items-start gap-3 rounded-xl border p-3 text-left transition-colors lg:w-full",
                  on ? "border-blue-200 bg-brand-50" : "border-transparent hover:bg-wash",
                )}
              >
                <span className={cx("mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                                    on ? "bg-brand text-white" : "bg-slate-100 text-slate-600")}>
                  {n + 1}
                </span>
                <span className="min-w-0">
                  <span className={cx("block text-sm font-semibold", on ? "text-brand" : "text-ink")}>{pick(s.title)}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                    <s.icon className="size-3.5 shrink-0" aria-hidden />
                    {pick(s.who)}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div role="tabpanel" aria-live="polite" className="min-w-0">
        <button
          type="button"
          onClick={() => setZoom(true)}
          aria-label={pick({ km: "មើលរូបធំ", en: "View full size" })}
          className="group relative block w-full overflow-hidden rounded-xl border border-line bg-white shadow-lg shadow-slate-900/5"
        >
          <img
            key={step.shot}
            src={src(step.shot)}
            srcSet={shotSet(src(step.shot))}
            sizes={WALK_SIZES}
            alt={pick(step.title)}
            width={2160}
            height={1350}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] h-auto w-full bg-wash"
          />
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 text-xs text-ink opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="size-3.5" aria-hidden />
            {pick({ km: "មើលរូបធំ", en: "View full size" })}
          </span>
        </button>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{pick({ km: `ជំហាន ${i + 1} នៃ ${steps.length}`, en: `Step ${i + 1} of ${steps.length}` })}</p>
            <h3 className="mt-0.5 text-lg font-semibold text-ink">{pick(step.title)}</h3>
            <p className="mt-1 max-w-2xl text-sm text-muted">{pick(step.body)}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => go(i - 1)} aria-label={pick({ km: "ជំហានមុន", en: "Previous step" })}
                    className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white hover:bg-wash">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label={pick({ km: "ជំហានបន្ទាប់", en: "Next step" })}
                    className="inline-flex size-10 items-center justify-center rounded-lg bg-navy text-white hover:bg-navy-600">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <Lightbox src={zoom ? src(step.shot) : null} alt={pick(step.title)} onClose={() => setZoom(false)} />
    </div>
  );
}
