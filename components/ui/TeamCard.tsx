import Image from "next/image";

interface TeamCardProps {
  name: string;
  role: string;
  src: string | null;
  alt: string;
  linkedIn?: string;
  onClick?: () => void;
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "");
}

export default function TeamCard({
  name,
  role,
  src,
  alt,
  onClick,
}: TeamCardProps) {
  return (
    <div className="hkb-tile group relative cursor-pointer h-full flex flex-col" data-tilt="7" onClick={onClick}>
      {/* Photo */}
      <div className="hkb-team-photo relative aspect-3/4 overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
            className="object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] grayscale-30 group-hover:grayscale-0 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full bg-[#111827] flex items-center justify-center transition-all duration-500 group-hover:bg-[#1a2535]">
            <span className="font-display font-bold text-[52px] leading-none text-hkb-silver select-none">
              {getInitials(name)}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="hkb-z1 px-5 pt-5 pb-6">
      <p className="font-display font-bold text-[20px] text-hkb-white mb-1.5 transition-colors duration-300 group-hover:text-[#F0F0F0]">
        {name}
      </p>
      <p className="font-sans font-bold text-[12px] text-hkb-silver-light uppercase tracking-widest">
        {role}
      </p>
      </div>
    </div>
  );
}
