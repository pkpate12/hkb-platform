import Image from "next/image";
import Link from "next/link";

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
  linkedIn = "#",
  onClick,
}: TeamCardProps) {
  return (
    <div className="group relative cursor-pointer" onClick={onClick}>
      {/* Photo */}
      <div className="hkb-team-photo relative aspect-[3/4] overflow-hidden mb-6">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] grayscale-[30%] group-hover:grayscale-0 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full bg-[#111827] flex items-center justify-center transition-all duration-500 group-hover:bg-[#1a2535]">
            <span className="font-display font-bold text-[52px] leading-none text-hkb-gold/80 select-none">
              {getInitials(name)}
            </span>
          </div>
        )}

        {/* LinkedIn — fades in on hover. stopPropagation so clicking it
            doesn't also trigger the card's onClick (modal open). */}
        <Link
          href={linkedIn}
          aria-label={`${name} on LinkedIn`}
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-4 right-4 z-[2] w-8 h-8 flex items-center justify-center bg-[rgba(5,5,5,0.6)] backdrop-blur-[8px] border border-white/[0.12] text-hkb-white/50 no-underline opacity-0 translate-y-2 transition-all duration-[350ms] group-hover:opacity-100 group-hover:translate-y-0 hover:border-hkb-gold hover:text-hkb-gold hover:bg-[rgba(5,5,5,0.8)]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </Link>
      </div>

      {/* Info */}
      <p className="font-display font-bold text-[20px] text-hkb-white mb-1.5 transition-colors duration-300 group-hover:text-[#F0F0F0]">
        {name}
      </p>
      <p className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.10em]">
        {role}
      </p>
    </div>
  );
}
