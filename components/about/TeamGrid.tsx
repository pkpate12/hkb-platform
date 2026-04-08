"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import TeamCard from "@/components/ui/TeamCard";
import TeamModal, { type TeamMember } from "@/components/ui/TeamModal";
import type { SanityPerson } from "@/lib/sanity.fetch";
import { urlFor } from "@/lib/sanity.image";

interface TeamGridProps {
  members: SanityPerson[];
}

function toTeamMember(person: SanityPerson): TeamMember {
  return {
    name: person.name,
    role: person.position ?? '',
    src: person.image?.asset ? urlFor(person.image).width(600).height(800).fit('crop').auto('format').url() : null,
    alt: person.image?.alt ?? person.name,
    bio: person.bio,
  };
}

export default function TeamGrid({ members }: TeamGridProps) {
  const team = members.map(toTeamMember);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Body scroll lock — prevents background scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? 0 : (i - 1 + team.length) % team.length,
    );
  }, [team.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((i) => (i === null ? 0 : (i + 1) % team.length));
  }, [team.length]);

  if (members.length === 0) return null;

  return (
    <>
      <section className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px] py-20 md:py-30 lg:py-40 border-t border-hkb-border-divider">
        <div className="reveal-in">
          <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-4">
            Leadership
          </p>
          <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white mb-10 lg:mb-16">
            Meet Your Team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <TeamCard
              key={member.name}
              {...member}
              onClick={() => setSelectedIndex(i)}
            />
          ))}
        </div>
      </section>

      {/* Modal — AnimatePresence detects mount/unmount and runs exit animation */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <TeamModal
            key="team-modal"
            member={team[selectedIndex]}
            memberIndex={selectedIndex}
            totalMembers={team.length}
            onClose={handleClose}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </>
  );
}
