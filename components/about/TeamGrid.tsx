import TeamCard from '@/components/ui/TeamCard';
import ScrollReveal from '@/components/effects/ScrollReveal';

const TEAM = [
  {
    name: 'Hari Bhagat',
    role: 'Founder & Chief Executive Officer',
    src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=85',
    alt: 'Hari Bhagat — Founder & CEO',
  },
  {
    name: 'Priya Sharma',
    role: 'Chief Operating Officer',
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=85',
    alt: 'Priya Sharma — COO',
  },
  {
    name: 'Michael Torres',
    role: 'Chief Financial Officer',
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=85',
    alt: 'Michael Torres — CFO',
  },
  {
    name: 'Rachel Kim',
    role: 'SVP, Acquisitions & Development',
    src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=85',
    alt: 'Rachel Kim — SVP Acquisitions',
  },
  {
    name: 'David Chen',
    role: 'VP, Revenue Management',
    src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=85',
    alt: 'David Chen — VP Revenue Management',
  },
  {
    name: 'Sarah Mitchell',
    role: 'VP, Asset Management',
    src: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=500&q=85',
    alt: 'Sarah Mitchell — VP Asset Management',
  },
  {
    name: 'James Okafor',
    role: 'VP, Technology & Innovation',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=85',
    alt: 'James Okafor — VP Technology',
  },
  {
    name: 'Amanda Liu',
    role: 'Director of Marketing',
    src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=85',
    alt: 'Amanda Liu — Director of Marketing',
  },
];

export default function TeamGrid() {
  return (
    <section className="w-full px-4 md:px-20 lg:px-[120px] py-[80px] md:py-[120px] lg:py-[160px] border-t border-hkb-border-divider">
      <ScrollReveal>
        <p className="font-sans font-bold text-[14px] text-hkb-gold uppercase tracking-[0.20em] mb-4">
          Leadership
        </p>
        <h2 className="font-display font-bold text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.01em] text-white mb-10 lg:mb-16">
          Meet Your Team
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {TEAM.map((member, i) => (
          <ScrollReveal
            key={member.name}
            delay={`${0.05 + (i % 4) * 0.08}s`}
          >
            <TeamCard {...member} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
