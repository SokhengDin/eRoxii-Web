"use client";

import { useEffect, useRef, useState } from "react";
import { EyeOff, LogIn, LogOut } from "lucide-react";

import { usePick } from "@/lib/i18n";
import { cx } from "@/components/ui";
import { asset } from "@/lib/asset";

// Real gate camera frames. The plates are blurred in the image files themselves, and the
// readings shown are made up (2XX-...), so no real plate is ever published.
// box: left, top, width, height of the detected plate, in % of the frame.
const FRAMES = [
  {
    id:    "entry",
    icon:  LogIn,
    tab:   { km: "ច្រកចូល", en: "Entry" },
    w:     1910,
    h:     1172,
    box:   [35.18, 39.16, 13.19, 8.96],
    plate: "2XX-0001",
    conf:  "0.97",
    time:  "0.18 s",
  },
  {
    id:    "exit",
    icon:  LogOut,
    tab:   { km: "ច្រកចេញ", en: "Exit" },
    w:     2086,
    h:     1164,
    box:   [38.11, 53.69, 12.85, 7.22],
    plate: "2XX-0002",
    conf:  "0.95",
    time:  "0.21 s",
  },
] as const;

// PlateDemo: what the camera sees and what the AI finds: the plate box, then the reading.
export function PlateDemo() {
  const pick              = usePick();
  const [n, setN]         = useState(0);
  const [seen, setSeen]   = useState(false);
  const ref               = useRef<HTMLDivElement>(null);
  const f                 = FRAMES[n];
  const [x, y, bw, bh]    = f.box;

  // Start the detection animation only when the frame scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-lg shadow-slate-900/5">
      <div role="tablist" aria-label={pick({ km: "កាមេរ៉ា", en: "Camera" })} className="flex gap-1 border-b border-line p-2">
        {FRAMES.map((fr, k) => (
          <button
            key={fr.id}
            type="button"
            role="tab"
            aria-selected={k === n}
            onClick={() => setN(k)}
            className={cx("inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          k === n ? "bg-navy text-white" : "text-muted hover:bg-wash")}
          >
            <fr.icon className="size-4" aria-hidden />
            {pick(fr.tab)}
          </button>
        ))}
      </div>

      <div ref={ref} className="relative overflow-hidden bg-slate-900" style={{ aspectRatio: `${f.w} / ${f.h}` }}>
        <img
          key={f.id}
          src={asset(`/demo/${f.id}.webp`)}
          srcSet={`${asset(`/demo/${f.id}-sm.webp`)} 960w, ${asset(`/demo/${f.id}.webp`)} 1600w`}
          sizes="(min-width: 1024px) 640px, 100vw"
          alt={pick({ km: "រូបពីកាមេរ៉ាច្រក ស្លាកលេខត្រូវបានធ្វើឱ្យព្រិល", en: "Gate camera frame, with the plate blurred" })}
          width={f.w}
          height={f.h}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />

        {seen && (
          <div key={f.id} className="absolute" style={{ left: `${x}%`, top: `${y}%`, width: `${bw}%`, height: `${bh}%` }}>
            <div className="plate-box absolute inset-0 rounded-[3px] border-2 border-[#22c55e] shadow-[0_0_0_9999px_rgba(15,23,42,.35)]" />
            <div className="plate-scan absolute inset-x-0 h-0.5 bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
            <div className="plate-label absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#22c55e] px-2 py-1 text-[11px] font-semibold text-slate-950 shadow sm:text-sm">
              {f.plate}
              <span className="ml-2 font-normal opacity-75">{f.conf}</span>
            </div>
          </div>
        )}
      </div>

      <figcaption className="grid grid-cols-3 gap-px border-t border-line bg-line text-center">
        {[
          { k: { km: "លទ្ធផល", en: "Reading" },        v: f.plate },
          { k: { km: "ទំនុកចិត្ត", en: "Confidence" }, v: f.conf },
          { k: { km: "រយៈពេល", en: "Time" },           v: f.time },
        ].map((c) => (
          <div key={c.k.en} className="bg-white px-2 py-2.5">
            <p className="text-xs text-muted">{pick(c.k)}</p>
            <p className="mt-0.5 text-sm font-semibold text-ink">{c.v}</p>
          </div>
        ))}
      </figcaption>
      <p className="flex items-start gap-2 border-t border-line bg-wash px-3 py-2 text-xs text-muted">
        <EyeOff className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        {pick({
          km: "រូបពិតពីកាមេរ៉ាច្រក។ ស្លាកលេខត្រូវបានធ្វើឱ្យព្រិល ហើយលទ្ធផលជាឧទាហរណ៍ (Demo) ដើម្បីការពារឯកជនភាពម្ចាស់រថយន្ត។",
          en: "Real gate camera frames. Plates are blurred and the readings are examples, to protect the car owners' privacy.",
        })}
      </p>
    </figure>
  );
}
