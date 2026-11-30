"use client";

// LOCAL PREVIEW — lightweight SVG portfolio map with 3D extruded state tiles.
// Paths are pre-projected (public/preview/us-map.json, d3-geo Albers) with a frame that keeps
// all of Florida incl. Miami / the Keys in view. Depth = 3 static offset copies (no SVG filters,
// no per-frame JS); hover lift is a CSS transform on one path, disabled on touch / reduced-motion.
import { useEffect, useState } from "react";
import { AssetTip } from "./AssetTip";

type MapData = {
  w: number;
  h: number;
  states: { id: string; name: string; d: string; hkb: 0 | 1 }[];
  points: Record<string, [number, number]>;
};

export type MapPin = { id: string; name: string; place: string };

export default function PortfolioSvgMap({ properties }: { properties: MapPin[] }) {
  const [data, setData] = useState<MapData | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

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

  const visible = new Set(properties.map((p) => p.id));
  const byId = new Map(properties.map((p) => [p.id, p]));
  const openId = hoverId ?? pinnedId;
  const open = openId ? byId.get(openId) : undefined;

  if (!data) return <div className="w-full aspect-[1440/760]" aria-hidden />;

  const point = openId ? data.points[openId] : undefined;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${data.w} ${data.h}`}
        className="hkb-map3d block w-full h-auto"
        role="img"
        aria-label="Map of HKB portfolio properties across the United States"
        onClick={(e) => {
          const target = e.target as Element | null;
          if (!target?.closest("[data-pin]")) setPinnedId(null);
        }}
      >
        {[9, 6, 3].map((dy, i) => (
          <g key={dy} transform={`translate(0 ${dy})`} aria-hidden>
            {data.states.map((s) => (
              <path key={s.id} d={s.d} fill={s.hkb ? ["#071327", "#0b1d3a", "#10284f"][i] : ["#050608", "#0a0c10", "#101319"][i]} />
            ))}
          </g>
        ))}
        <g>
          {data.states.map((s) => (
            <path key={s.id} d={s.d} className={`hkb-map3d-state${s.hkb ? " is-hkb" : ""}`}>
              <title>{s.name}</title>
            </path>
          ))}
        </g>
        <g>
          {Object.entries(data.points)
            .filter(([id]) => visible.has(id) && byId.has(id))
            .map(([id, [x, y]]) => {
              const pin = byId.get(id)!;
              const label = `${pin.name}, ${pin.place}`;
              return (
                <g
                  key={id}
                  data-pin=""
                  transform={`translate(${x} ${y})`}
                  tabIndex={0}
                  role="button"
                  aria-label={label}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setHoverId(id)}
                  onMouseLeave={() => setHoverId((cur) => (cur === id ? null : cur))}
                  onFocus={() => setHoverId(id)}
                  onBlur={() => setHoverId((cur) => (cur === id ? null : cur))}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPinnedId((cur) => (cur === id ? null : id));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPinnedId((cur) => (cur === id ? null : id));
                    }
                  }}
                >
                  <circle r="18" fill="transparent" />
                  <circle r="11" className="hkb-map3d-ping" />
                  <circle r="5" fill="#3B75F2" stroke="#ffffff" strokeWidth="1.5" />
                </g>
              );
            })}
        </g>
      </svg>
      {open && point && (
        <div
          className="absolute z-20 pointer-events-none max-w-[min(230px,70%)]"
          style={{
            left: `${(point[0] / data.w) * 100}%`,
            top: `${(point[1] / data.h) * 100}%`,
            transform: tipTransform(point[0] / data.w, point[1] / data.h),
          }}
        >
          <AssetTip name={open.name} place={open.place} />
        </div>
      )}
    </div>
  );
}

function tipTransform(nx: number, ny: number) {
  const flipX = nx > 0.62;
  const flipY = ny < 0.18;
  const x = flipX ? "calc(-100% - 14px)" : "14px";
  const y = flipY ? "12px" : "calc(-100% - 12px)";
  return `translate(${x}, ${y})`;
}
