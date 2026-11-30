export function portfolioPlace(address: string): string {
  const parts = address.split(",").map((part) => part.trim()).filter(Boolean);
  if (parts.length < 2) return address;
  const city = parts[parts.length - 2];
  const state = parts[parts.length - 1].split(/\s+/)[0];
  return `${city}, ${state}`;
}

export function AssetTip({ name, place }: { name: string; place: string }) {
  return (
    <span className="block max-w-[230px] px-3 py-2 bg-[#0E2745] text-left shadow-[0_10px_24px_rgba(0,0,0,0.45)] border border-white/15">
      <span className="block font-sans font-semibold text-[12px] leading-[1.35] text-white">
        {name}
      </span>
      {place ? (
        <span className="block font-sans text-[11px] leading-snug text-white/70 mt-0.5">
          {place}
        </span>
      ) : null}
    </span>
  );
}
