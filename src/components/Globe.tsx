"use client";

import { motion } from "motion/react";

/**
 * Orthographic globe centred over the western Pacific with Tokyo as the anchor.
 * Only a graticule is drawn (no coastlines), and the outbound routes end at
 * unlabelled points — this is a symbol of international orientation, not a
 * map of offices or service coverage.
 */

const R = 260;
const C = 300;
const LON0 = 150;
const LAT0 = 22;
const rad = (d: number) => (d * Math.PI) / 180;

function project(lon: number, lat: number) {
  const l = rad(lon - LON0);
  const p = rad(lat);
  const p0 = rad(LAT0);
  const cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  const x = C + R * Math.cos(p) * Math.sin(l);
  const y = C - R * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l));
  return { x, y, visible: cosc >= 0 };
}

function polyline(points: { x: number; y: number; visible: boolean }[]) {
  let d = "";
  let pen = false;
  for (const pt of points) {
    if (!pt.visible) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    pen = true;
  }
  return d;
}

const meridians = Array.from({ length: 24 }, (_, i) => i * 15).map((lon) =>
  polyline(Array.from({ length: 73 }, (_, j) => project(lon, -90 + j * 2.5))),
);
const parallels = [-60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map((lat) =>
  polyline(Array.from({ length: 145 }, (_, j) => project(-180 + j * 2.5, lat))),
);

const tokyo = project(139.7, 35.7);

// Abstract, unlabelled destinations: chosen only for composition.
const targets = [
  [215, 50],
  [95, 15],
  [175, -20],
  [120, 58],
  [205, 18],
  [85, 42],
].map(([lon, lat]) => project(lon, lat));

function arc(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  // Bend perpendicular to the chord, on the side facing away from the globe centre.
  let nx = -(b.y - a.y) / len;
  let ny = (b.x - a.x) / len;
  if (nx * (mx - C) + ny * (my - C) < 0) {
    nx = -nx;
    ny = -ny;
  }
  const lift = len * 0.32;
  return `M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${(mx + nx * lift).toFixed(1)},${(my + ny * lift).toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
}

export function Globe() {
  return (
    <svg
      viewBox="0 0 600 600"
      className="h-full w-full"
      role="img"
      aria-label="Stylised globe with routes extending outward from Tokyo"
    >
      <defs>
        <radialGradient id="globe-fill" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#173a7a" />
          <stop offset="1" stopColor="#0a1a3a" />
        </radialGradient>
        <radialGradient id="tokyo-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#df0712" stopOpacity="0.55" />
          <stop offset="1" stopColor="#df0712" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={C} cy={C} r={R} fill="url(#globe-fill)" />
      <g fill="none" stroke="#ffffff" strokeWidth="0.6">
        {meridians.map((d, i) => (
          <path key={`m${i}`} d={d} strokeOpacity={0.1} />
        ))}
        {parallels.map((d, i) => (
          <path key={`p${i}`} d={d} strokeOpacity={i === 4 ? 0.2 : 0.1} />
        ))}
      </g>
      <circle cx={C} cy={C} r={R} fill="none" stroke="#ffffff" strokeOpacity="0.25" />
      <circle cx={C} cy={C} r={R + 22} fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeDasharray="2 6" />

      {targets.map((t, i) => (
        <g key={i}>
          <motion.path
            d={arc(tokyo, t)}
            fill="none"
            stroke={i === 0 ? "#df0712" : "#ffffff"}
            strokeOpacity={i === 0 ? 0.95 : 0.5}
            strokeWidth={i === 0 ? 1.6 : 1}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.8, delay: 0.3 + i * 0.18, ease: [0.65, 0, 0.35, 1] }}
          />
          <motion.circle
            cx={t.x}
            cy={t.y}
            r="2.2"
            fill="#ffffff"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.75 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ delay: 1.6 + i * 0.18 }}
          />
        </g>
      ))}

      <circle cx={tokyo.x} cy={tokyo.y} r="34" fill="url(#tokyo-glow)" />
      <motion.circle
        cx={tokyo.x}
        cy={tokyo.y}
        fill="none"
        stroke="#df0712"
        animate={{ r: [5, 26], opacity: [0.9, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
      />
      <circle cx={tokyo.x} cy={tokyo.y} r="4.5" fill="#df0712" stroke="#ffffff" strokeWidth="1.5" />
      <g transform={`translate(${tokyo.x - 14} ${tokyo.y - 14})`}>
        <line x1="0" y1="0" x2="-34" y2="-34" stroke="#ffffff" strokeOpacity="0.5" />
        <text x="-38" y="-42" textAnchor="end" fill="#ffffff" fontSize="13" fontWeight="600" letterSpacing="2.5" className="font-display">
          TOKYO
        </text>
        <text x="-38" y="-26" textAnchor="end" fill="#ffffff" fillOpacity="0.5" fontSize="10" letterSpacing="1.5">
          35.69°N 139.70°E
        </text>
      </g>
    </svg>
  );
}
