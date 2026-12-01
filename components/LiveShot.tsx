"use client";

import { useEffect, useRef, useState } from "react";
import { ScanLine } from "lucide-react";

import { Shot } from "@/components/ui";

// The cashier screen was recorded with test pictures in its four camera panes. LiveShot lays
// the real gate camera frames over them (plates blurred in the files) and pops up the plate
// reading the screen shows. All numbers are in % of the screenshot (2160 x 1350).
//   pane: left, top, width, height of a camera pane
//   zoom: the frame placed inside the capture pane so the plate fills it (width, height, left, top)
//   box:  the plate inside the capture pane (left, top, width, height)
const PANES = [
  {
    frame:   "entry",
    capture: [20.37, 41.04, 27.41, 22.37],
    context: [20.37, 67.93, 27.41, 22.37],
    zoom:    [367.31, 442.26, -103.46, -142.83],
    box:     [25.8, 30.4, 48.5, 39.6],
  },
  {
    frame:   "exit",
    capture: [48.33, 41.04, 27.41, 22.37],
    context: [48.33, 67.93, 27.41, 22.37],
    zoom:    [401.15, 439.25, -128.65, -201.7],
    box:     [24.2, 34.2, 51.5, 31.7],
  },
] as const;

// The reading on each recorded screen (test plates, not real ones): the Khmer and English
// walkthroughs used different test cars.
const READING = { km: { plate: "2BK-7314", conf: "97%" }, en: { plate: "2BX-5821", conf: "97%" } };

const at = ([l, t, w, h]: readonly number[]) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` });

export function LiveShot({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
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
    <Shot src={src} alt={alt} priority={priority}>
      <div ref={ref} className="pointer-events-none absolute inset-0 [container-type:inline-size]" aria-hidden>
        {PANES.map((p) => (
          <div key={p.frame}>
            {/* Context pane: the whole frame, the camera's date stamp cropped off the top. */}
            <div className="absolute overflow-hidden bg-slate-800" style={at(p.context)}>
              <img
                src={`/demo/${p.frame}-sm.webp`}
                alt=""
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                className="size-full object-cover object-bottom"
              />
            </div>

            {/* Capture pane: zoomed on the plate, with the detection box and the reading. */}
            <div className="absolute overflow-hidden bg-slate-800" style={at(p.capture)}>
              <img
                src={`/demo/${p.frame}-sm.webp`}
                alt=""
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                className="absolute max-w-none"
                style={{ width: `${p.zoom[0]}%`, height: `${p.zoom[1]}%`, left: `${p.zoom[2]}%`, top: `${p.zoom[3]}%` }}
              />
              {seen && (
                <div className="absolute" style={at(p.box)}>
                  <div className="plate-box absolute inset-0 rounded-[2px] border-2 border-[#22c55e]" />
                  <div className="plate-scan absolute inset-x-0 h-0.5 bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
                  <div className="plate-label absolute bottom-full left-1/2 mb-[0.4cqw] inline-flex -translate-x-1/2 items-center gap-[0.35em] whitespace-nowrap rounded-[0.3em] bg-[#22c55e] px-[0.5em] py-[0.3em] text-[1.15cqw] font-semibold leading-none text-slate-950 shadow">
                    <ScanLine className="size-[1.1em]" />
                    {reading.plate}
                    <span className="font-normal opacity-75">{reading.conf}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Shot>
  );
}
