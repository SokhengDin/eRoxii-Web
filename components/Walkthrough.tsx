"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, Pause, Play } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useLang, usePick } from "@/lib/i18n";
import { cx } from "@/components/ui";
import { LIVE_SHOTS, PlatePopups } from "@/components/LiveShot";
import { asset, small } from "@/lib/asset";

const SLIDE_MS   = 6500;
const WALK_SIZES = "(min-width: 1280px) 1180px, 100vw";

export type Step = {
  shot:  string;
  image?: string;   // a picture in /public used instead of the app screen named by shot; may hold {lang}
  ratio?: number;   // width / height of that picture (app screens are 16:10)
  icon:  LucideIcon;
  who:   { km: string; en: string };
  title: { km: string; en: string };
  body:  { km: string; en: string };
};

// useShotSrc: the screen in the site's language (the app was walked through in Khmer and in English).
export function useShotSrc() {
  const { lang } = useLang();
  return useCallback((name: string) => asset(`/shots/${lang}/${name}.webp`), [lang]);
}

// shotSet: a 960 px copy for phones and the full screen for wide displays.
export function shotSet(full: string) {
  return `${small(full)} 960w, ${full} 2160w`;
}

// Walkthrough: a day at the gate as a slide presentation. It plays by itself once on screen,
// pauses on hover, touch or keyboard focus, swipes on phones and goes full screen.
export function Walkthrough({ steps }: { steps: Step[] }) {
  const pick                    = usePick();
  const src                     = useShotSrc();
  const [i, setI]               = useState(0);
  const [playing, setPlaying]   = useState(true);
  const [held, setHeld]         = useState(false);
  const [visible, setVisible]   = useState(false);
  const [full, setFull]         = useState(false);
  const stageRef                = useRef<HTMLDivElement>(null);
  const touchX                  = useRef<number | null>(null);
  const step                    = steps[i];
  const running                 = playing && !held && visible;

  const { lang }                = useLang();
  // image may hold {lang} for pictures taken in both languages ("/solar/{lang}/boxes.webp")
  const srcOf = useCallback((s: Step) => (s.image ? asset(s.image.replace("{lang}", lang)) : src(s.shot)), [src, lang]);

  const go = useCallback((n: number) => setI((n + steps.length) % steps.length), [steps.length]);

  // Play only while the slides are on screen, and never for people who ask for less motion.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(i + 1), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [running, i, go]);

  // Fetch the slides next to the current one, so Next and Previous show them at once.
  useEffect(() => {
    for (const n of [i + 1, i - 1]) {
      const s   = steps[(n + steps.length) % steps.length];
      const img = new Image();
      img.sizes  = WALK_SIZES;
      img.srcset = shotSet(srcOf(s));
    }
  }, [i, steps, srcOf]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else stageRef.current?.requestFullscreen?.().catch(() => {});
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); go(i - 1); }
    if (e.key === " ")          { e.preventDefault(); setPlaying((p) => !p); }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchX.current;
    touchX.current = null;
    setHeld(false);
    if (start === null) return;
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
  };

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-roledescription={pick({ km: "បទបង្ហាញ", en: "slide show" })}
      aria-label={pick({ km: "មួយថ្ងៃនៅច្រក", en: "A day at the gate" })}
      onKeyDown={onKey}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setHeld(true); }}
      onTouchEnd={onTouchEnd}
      className={cx(
        "group/slides relative overflow-hidden rounded-2xl border border-line bg-white text-ink shadow-xl shadow-slate-900/5 outline-none focus-visible:ring-4 focus-visible:ring-brand/30",
        full && "flex h-dvh flex-col rounded-none border-0",
      )}
    >
      {/* Progress: one segment per slide; the current one fills while it plays. */}
      <div className="flex gap-1 px-4 pt-4 sm:px-6 sm:pt-5" aria-hidden>
        {steps.map((s, n) => (
          <button
            key={s.shot}
            type="button"
            tabIndex={-1}
            onClick={() => setI(n)}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200"
          >
            <span
              key={n === i ? `${i}-${running}` : n}
              className={cx("block h-full rounded-full bg-brand", n < i ? "w-full" : n > i ? "w-0" : running ? "slide-fill" : "w-full opacity-60")}
              style={n === i && running ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
            />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 px-4 pb-3 pt-3 sm:px-6">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
          <step.icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted">
            {pick({ km: `ស្លាយ ${i + 1} នៃ ${steps.length}`, en: `Slide ${i + 1} of ${steps.length}` })}
            <span className="mx-2 inline-block h-3 w-px bg-line align-middle" aria-hidden />
            {pick(step.who)}
          </p>
          <h3 className="truncate text-base font-semibold text-ink sm:text-xl">{pick(step.title)}</h3>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button type="button" onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? pick({ km: "ផ្អាក", en: "Pause" }) : pick({ km: "ចាក់", en: "Play" })}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-line bg-white text-ink hover:bg-wash">
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button type="button" onClick={toggleFull}
                  aria-label={full ? pick({ km: "ចេញពីពេញអេក្រង់", en: "Exit full screen" }) : pick({ km: "ពេញអេក្រង់", en: "Full screen" })}
                  className="hidden size-9 items-center justify-center rounded-lg border border-line bg-white text-ink hover:bg-wash sm:inline-flex">
            {full ? <Minimize className="size-4" /> : <Maximize className="size-4" />}
          </button>
        </div>
      </div>

      {/* In full screen the picture area takes all the height left; the picture is the largest 16:10
          box that fits in it (container units), so the plate popups stay on the picture. */}
      <div className={cx("relative px-2 sm:px-6", full && "flex min-h-0 flex-1 items-center justify-center [container-type:size]")}>
        <div className="relative" style={full ? { width: `min(100cqw, ${(step.ratio ?? 1.6) * 100}cqh)` } : undefined}>
          <img
            key={step.shot}
            src={srcOf(step)}
            srcSet={shotSet(srcOf(step))}
            sizes={WALK_SIZES}
            alt={pick(step.title)}
            width={2160}
            height={1350}
            decoding="async"
            className={cx("slide-in block h-auto w-full rounded-xl border border-line object-contain", step.ratio ? "bg-slate-100" : "bg-white")}
            style={{ aspectRatio: full ? String(step.ratio ?? 1.6) : "1.6" }}
          />
          {LIVE_SHOTS.has(step.shot) && <PlatePopups key={src(step.shot)} src={src(step.shot)} />}
        </div>

        <button type="button" onClick={() => go(i - 1)} aria-label={pick({ km: "ស្លាយមុន", en: "Previous slide" })}
                className="absolute left-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-ink shadow-lg backdrop-blur hover:bg-white sm:inline-flex sm:left-8">
          <ChevronLeft className="size-6" />
        </button>
        <button type="button" onClick={() => go(i + 1)} aria-label={pick({ km: "ស្លាយបន្ទាប់", en: "Next slide" })}
                className="absolute right-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-ink shadow-lg backdrop-blur hover:bg-white sm:inline-flex sm:right-8">
          <ChevronRight className="size-6" />
        </button>
      </div>

      <div className={cx("flex items-start gap-3 px-4 pt-4 sm:px-6", full ? "pb-4" : "pb-5 sm:pb-6")}>
        <p aria-live="polite" className="min-h-[3rem] flex-1 text-sm leading-relaxed text-muted sm:text-base">{pick(step.body)}</p>
        <div className="flex shrink-0 gap-2 sm:hidden">
          <button type="button" onClick={() => go(i - 1)} aria-label={pick({ km: "ស្លាយមុន", en: "Previous slide" })}
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white text-ink">
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => go(i + 1)} aria-label={pick({ km: "ស្លាយបន្ទាប់", en: "Next slide" })}
                  className="inline-flex size-10 items-center justify-center rounded-lg bg-navy text-white">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
