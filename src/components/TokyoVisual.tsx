"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Bespoke hero illustration: an abstract Shinjuku skyline at dusk, with
 * flowing routes leaving a single point — echoing the sweep of the "S" mark.
 * Pure SVG: crisp at any size, no stock photography.
 */

type Tower = { x: number; w: number; h: number; tone: number; top?: "twin" | "spire" | "step" | "slant" };

// Hand-placed silhouette. Heights are measured up from the ground line (y = 600).
const back: Tower[] = [
  { x: -10, w: 46, h: 210, tone: 0 },
  { x: 30, w: 38, h: 260, tone: 0, top: "step" },
  { x: 72, w: 30, h: 180, tone: 0 },
  { x: 236, w: 40, h: 300, tone: 0, top: "slant" },
  { x: 380, w: 52, h: 240, tone: 0 },
  { x: 430, w: 60, h: 190, tone: 0 },
];

const front: Tower[] = [
  { x: 0, w: 64, h: 150, tone: 1 },
  { x: 58, w: 52, h: 236, tone: 1 },
  { x: 108, w: 76, h: 340, tone: 2, top: "twin" }, // nod to the twin-tower civic landmark of Shinjuku
  { x: 190, w: 44, h: 250, tone: 1, top: "spire" },
  { x: 232, w: 58, h: 196, tone: 1 },
  { x: 296, w: 46, h: 286, tone: 2, top: "step" },
  { x: 346, w: 40, h: 170, tone: 1 },
  { x: 388, w: 64, h: 222, tone: 1 },
  { x: 448, w: 40, h: 140, tone: 1 },
];

const GROUND = 600;

function towerPath({ x, w, h, top }: Tower) {
  const y = GROUND - h;
  const r = x + w;
  switch (top) {
    case "twin": {
      const notch = w * 0.32;
      return `M${x},${GROUND} V${y + 18} H${x + notch} V${y} H${x + notch + 6} V${y + 40} H${r - notch - 6} V${y} H${r - notch} V${y + 18} H${r} V${GROUND} Z`;
    }
    case "spire":
      return `M${x},${GROUND} V${y + 20} L${x + w / 2},${y - 26} L${r},${y + 20} V${GROUND} Z`;
    case "step":
      return `M${x},${GROUND} V${y + 24} H${x + 8} V${y + 10} H${x + 16} V${y} H${r - 16} V${y + 10} H${r - 8} V${y + 24} H${r} V${GROUND} Z`;
    case "slant":
      return `M${x},${GROUND} V${y + 30} L${r},${y} V${GROUND} Z`;
    default:
      return `M${x},${GROUND} V${y} H${r} V${GROUND} Z`;
  }
}

const routes = [
  "M150 236 C 230 150, 360 110, 520 120",
  "M150 236 C 260 200, 380 210, 520 250",
  "M150 236 C 210 120, 300 40, 400 -20",
  "M150 236 C 110 150, 60 90, -20 60",
];

export function TokyoVisual({ showFooterCaption = true }: { showFooterCaption?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const ySky = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden bg-navy-deep">
      <svg
        viewBox="0 0 480 600"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Abstract illustration of the Shinjuku skyline with routes extending outward from Tokyo"
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#081429" />
            <stop offset="0.55" stopColor="#0d1f45" />
            <stop offset="1" stopColor="#173a7a" />
          </linearGradient>
          <linearGradient id="t0" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b3f80" stopOpacity="0.55" />
            <stop offset="1" stopColor="#12306a" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="t1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0d2350" />
            <stop offset="1" stopColor="#0a1c40" />
          </linearGradient>
          <linearGradient id="t2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#123068" />
            <stop offset="0.5" stopColor="#0c2252" />
            <stop offset="1" stopColor="#091a3c" />
          </linearGradient>
          <pattern id="floors" width="6" height="7" patternUnits="userSpaceOnUse">
            <rect width="6" height="1" fill="#ffffff" opacity="0.07" />
          </pattern>
          <pattern id="mullions" width="9" height="600" patternUnits="userSpaceOnUse">
            <rect width="1" height="600" fill="#ffffff" opacity="0.045" />
          </pattern>
          <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#df0712" stopOpacity="0.45" />
            <stop offset="1" stopColor="#df0712" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#081429" stopOpacity="0" />
            <stop offset="1" stopColor="#081429" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <rect width="480" height="600" fill="url(#sky)" />

        {/* Sky: latitude-like arcs and the routes */}
        <motion.g style={{ y: ySky }}>
          {[120, 190, 260, 330].map((r, i) => (
            <circle key={r} cx="150" cy="236" r={r} fill="none" stroke="#ffffff" strokeOpacity={0.07 - i * 0.012} />
          ))}
          {routes.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke={i === 0 ? "#df0712" : "#ffffff"}
              strokeOpacity={i === 0 ? 0.9 : 0.35}
              strokeWidth={i === 0 ? 1.4 : 1}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, delay: 0.6 + i * 0.25, ease: [0.65, 0, 0.35, 1] }}
            />
          ))}
          <circle cx="150" cy="236" r="26" fill="url(#glow)" />
          <motion.circle
            cx="150"
            cy="236"
            r="10"
            fill="none"
            stroke="#df0712"
            strokeOpacity="0.6"
            animate={{ r: [6, 22], opacity: [0.8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
          />
          <circle cx="150" cy="236" r="3.5" fill="#df0712" />
        </motion.g>

        {/* Back row of towers */}
        <motion.g style={{ y: yBack }}>
          {back.map((t) => (
            <path key={`b${t.x}`} d={towerPath(t)} fill="url(#t0)" />
          ))}
        </motion.g>

        {/* Front row */}
        <motion.g style={{ y: yFront }}>
          {front.map((t) => {
            const d = towerPath(t);
            return (
              <g key={`f${t.x}`}>
                <path d={d} fill={t.tone === 2 ? "url(#t2)" : "url(#t1)"} />
                <path d={d} fill="url(#floors)" />
                <path d={d} fill="url(#mullions)" />
                {/* lit edge */}
                <line x1={t.x + 0.5} x2={t.x + 0.5} y1={GROUND - t.h + 20} y2={GROUND} stroke="#ffffff" strokeOpacity="0.14" />
              </g>
            );
          })}
          {/* aircraft-warning lights */}
          <circle cx="212" cy={GROUND - 250 - 26} r="1.6" fill="#df0712" />
          <circle cx="146" cy={GROUND - 340} r="1.4" fill="#df0712" opacity="0.8" />
          <rect x="-10" y={GROUND - 4} width="500" height="200" fill="#081429" />
        </motion.g>

        <rect y="420" width="480" height="180" fill="url(#haze)" />
      </svg>

      {/* Caption overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-6 text-[0.68rem] font-medium tracking-[0.2em] text-white/55 uppercase sm:p-8">
        <span>Tokyo</span>
        <span className="tabular-nums">35.69° N · 139.70° E</span>
      </div>
      {showFooterCaption && (
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
        <p className="font-display text-sm leading-snug font-medium text-white/85">
          Shinjuku, Tokyo
          <span className="block text-white/45">Established 2014</span>
        </p>
        <span lang="ja" className="font-jp text-xs tracking-[0.3em] text-white/40 [writing-mode:vertical-rl]">
          東京・新宿
        </span>
      </div>
      )}
    </div>
  );
}
