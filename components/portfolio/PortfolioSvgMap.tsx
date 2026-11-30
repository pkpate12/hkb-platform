"use client";

// LOCAL PREVIEW — lightweight SVG portfolio map with 3D extruded state tiles.
// Paths are pre-projected (public/preview/us-map.json, d3-geo Albers) with a frame that keeps
// all of Florida incl. Miami / the Keys in view. Depth = 3 static offset copies (no SVG filters,
// no per-frame JS); hover lift is a CSS transform on one path, disabled on touch / reduced-motion.
import { useEffect, useState } from "react";

type MapData = {
  w: number;
  h: number;
  states: { id: string; name: string; d: string; hkb: 0 | 1 }[];
  points: Record<string, [number, number]>;
};

export default function PortfolioSvgMap({ visibleIds }: { visibleIds: Set<string> }) {
  const [data, setData] = useState<MapData | null>(null);
  useEffect(() => {
    let alive = true;
    fetch("/preview/us-map.json")
      .then((r) => r.json())
      .then((j: MapData) => alive && setData(j))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!data) return <div className="w-full aspect-[1440/760]" aria-hidden />;

  return (
    <svg
      viewBox={`0 0 ${data.w} ${data.h}`}
      className="hkb-map3d block w-full h-auto"
      role="img"
      aria-label="Map of HKB portfolio properties across the United States"
    >
      {/* extrusion: stacked offset copies, darkest at the bottom */}
      {[9, 6, 3].map((dy, i) => (
        <g key={dy} transform={`translate(0 ${dy})`} aria-hidden>
          {data.states.map((s) => (
            <path key={s.id} d={s.d} fill={s.hkb ? ["#071327", "#0b1d3a", "#10284f"][i] : ["#050608", "#0a0c10", "#101319"][i]} />
          ))}
        </g>
      ))}
      {/* top faces */}
      <g>
        {data.states.map((s) => (
          <path key={s.id} d={s.d} className={`hkb-map3d-state${s.hkb ? " is-hkb" : ""}`}>
            <title>{s.name}</title>
          </path>
        ))}
      </g>
      {/* markers */}
      <g>
        {Object.entries(data.points)
          .filter(([id]) => visibleIds.has(id))
          .map(([id, [x, y]]) => (
            <g key={id} transform={`translate(${x} ${y})`}>
              <circle r="11" className="hkb-map3d-ping" />
              <circle r="5" fill="#3B75F2" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          ))}
      </g>
    </svg>
  );
}
