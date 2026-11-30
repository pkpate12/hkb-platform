"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import TeamCard from "@/components/ui/TeamCard";
import TeamModal, { type TeamMember } from "@/components/ui/TeamModal";
import type { SanityPerson } from "@/lib/sanity.fetch";
import { urlFor } from "@/lib/sanity.image";

interface TeamGridProps {
  members: SanityPerson[];
  attorneys?: SanityPerson[];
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

type ModalSource = 'team' | 'attorney';

export default function TeamGrid({ members, attorneys = [] }: TeamGridProps) {
  const team = members.map(toTeamMember);
  const attorneyList = attorneys.map(toTeamMember);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [modalSource, setModalSource] = useState<ModalSource>('team');

  const activeList = modalSource === 'team' ? team : attorneyList;

  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedIndex]);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? 0 : (i - 1 + activeList.length) % activeList.length,
    );
  }, [activeList.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((i) => (i === null ? 0 : (i + 1) % activeList.length));
  }, [activeList.length]);

  const openModal = (index: number, source: ModalSource) => {
    setModalSource(source);
    setSelectedIndex(index);
  };

  if (members.length === 0 && attorneys.length === 0) return null;

  return (
    <>
      <section className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px] pt-20 md:pt-30 lg:pt-40 pb-20 md:pb-30 lg:pb-40 border-t border-hkb-border-divider">

        {/* ── Team ───────────────────────────────────────────── */}
        {members.length > 0 && (
          <>
            <div className="reveal-in">
              <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-4">
                Leadership
              </p>
              <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white mb-10 lg:mb-16">
                Meet Your Team
              </h2>
            </div>
            <div className={`hkb-tilt-grid grid grid-cols-1 sm:grid-cols-2 gap-8 ${team.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {team.map((member, i) => (
                <TeamCard
                  key={member.name}
                  {...member}
                  onClick={() => openModal(i, 'team')}
                />
              ))}
            </div>
          </>
        )}

        {/* ── Divider ─────────────────────────────────────────── */}
        {members.length > 0 && attorneys.length > 0 && (
          <div className="border-t border-hkb-border-divider mt-16 lg:mt-20 pt-14 lg:pt-16">
            <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-10 lg:mb-14">
              Legal
            </p>
            <div className="hkb-tilt-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {attorneyList.map((member, i) => (
                <TeamCard
                  key={member.name}
                  {...member}
                  onClick={() => openModal(i, 'attorney')}
                />
              ))}
            </div>
          </div>
        )}

        {/* Attorneys only (no team members) */}
        {members.length === 0 && attorneys.length > 0 && (
          <>
            <div className="reveal-in">
              <p className="font-sans font-bold text-[14px] text-hkb-silver-light uppercase tracking-[0.20em] mb-4">
                Legal
              </p>
              <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-hkb-white mb-10 lg:mb-16">
                Our Attorneys
              </h2>
            </div>
            <div className="hkb-tilt-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {attorneyList.map((member, i) => (
                <TeamCard
                  key={member.name}
                  {...member}
                  onClick={() => openModal(i, 'attorney')}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <AnimatePresence>
        {selectedIndex !== null && (
          <TeamModal
            key="team-modal"
            member={activeList[selectedIndex]}
            memberIndex={selectedIndex}
            totalMembers={activeList.length}
            onClose={handleClose}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </>
  );
}
