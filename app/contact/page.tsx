import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import { resolveDomain, BRAND } from '@/lib/domain';

export async function generateMetadata(): Promise<Metadata> {
  const brand = BRAND[await resolveDomain()];
  return {
    title: `Contact — ${brand}`,
    description: `Get in touch with ${brand} to discuss acquisitions, partnerships, and investment opportunities.`,
  };
}

export default async function ContactPage() {
  const domain = await resolveDomain();

  return (
    <>
      <main className="min-h-screen bg-hkb-black flex items-center justify-center pt-36 pb-24 md:pt-44 md:pb-32 lg:pt-48 lg:pb-40">
        <div className="w-full max-w-170 px-8">

          {/* Eyebrow */}
          <p
            className="font-sans font-bold text-[12px] text-hkb-silver-light uppercase tracking-[0.20em] text-center mb-5 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            Get in Touch
          </p>

          {/* Headline */}
          <h1
            className="font-display font-bold text-[30px] md:text-[38px] lg:text-[44px] leading-[1.2] tracking-[-0.01em] text-hkb-white text-center mb-6 animate-fade-up"
            style={{ animationDelay: "0.6s" }}
          >
            Let&apos;s Discuss Your{' '}
            <span className="relative inline-block">
              Next Asset.
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-500 opacity-70" />
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            className="font-sans font-normal text-[15px] leading-[1.7] text-slate-400 text-center mb-14 max-w-130 mx-auto animate-fade-up"
            style={{ animationDelay: "0.9s" }}
          >
            Whether it&apos;s a partnership, an acquisition opportunity, or an operational question — we&apos;d like to hear from you.
          </p>

          {/* Gold divider */}
          <div
            className="w-10 h-0.5 bg-blue-accent mx-auto mb-14 animate-line-reveal origin-center"
            style={{ animationDelay: "0.75s" }}
          />

          {/* Form */}
          <ContactForm domain={domain} />

        </div>
      </main>
    </>
  );
}
