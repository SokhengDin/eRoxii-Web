"use client";

import { useEffect, useRef, useState } from "react";
import { ScanLine } from "lucide-react";

import { Shot } from "@/components/ui";

// The camera panes of the screenshots already carry the real gate frames (plates blurred,
// detection box drawn in). LiveShot adds the moment of reading: a scan over the plate and
// the reading popping up. All numbers are in % of the screenshot (2160 x 1350).
//   capture: left, top, width, height of the capture pane
//   box:     the plate inside the capture pane (left, top, width, height)
const PANES = [
  {
    frame:   "entry",
    capture: [20.37, 41.04, 27.41, 22.37],
    box:     [25, 29.6, 50, 40.9],
  },
  {
    frame:   "exit",
    capture: [48.33, 41.04, 27.41, 22.37],
    box:     [25, 34.6, 50, 30.8],
  },
] as const;

// The reading on each recorded screen (test plates, not real ones): the Khmer and English
// walkthroughs used different test cars.
const READING = { km: { plate: "2BK-7314", conf: "97%" }, en: { plate: "2BX-5821", conf: "97%" } };

const at = ([l, t, w, h]: readonly number[]) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` });

// Screens whose camera panes carry the real frames, so they can show the reading.
export const LIVE_SHOTS = new Set(["guard", "pay", "paid"]);

// PlatePopups: a layer over a screenshot with the scan and the reading on both capture panes.
export function PlatePopups({ src }: { src: string }) {
  const reading         = READING[src.includes("/km/") ? "km" : "en"];
  const ref             = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  // Pop the readings up once the screen is on view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 [container-type:inline-size]" aria-hidden>
      {seen && PANES.map((p) => (
        <div key={p.frame} className="absolute" style={at(p.capture)}>
          <div className="absolute" style={at(p.box)}>
            <div className="plate-scan absolute inset-x-0 h-0.5 bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
            <div className="plate-label absolute bottom-full left-1/2 mb-[0.4cqw] inline-flex -translate-x-1/2 items-center gap-[0.35em] whitespace-nowrap rounded-[0.3em] bg-[#22c55e] px-[0.5em] py-[0.3em] text-[1.15cqw] font-semibold leading-none text-slate-950 shadow">
              <ScanLine className="size-[1.1em]" />
              {reading.plate}
              <span className="font-normal opacity-75">{reading.conf}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function LiveShot({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <Shot src={src} alt={alt} priority={priority}>
      <PlatePopups src={src} />
    </Shot>
  );
}
