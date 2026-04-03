import type { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact — HKB Hotel Group',
  description:
    'Get in touch with HKB Hotel Group to discuss acquisitions, partnerships, and investment opportunities.',
};

export default function ContactPage() {
  return (
    <>
      <main className="min-h-screen bg-hkb-black flex items-center justify-center py-24 md:py-32 lg:py-40">
        <div className="w-full max-w-[680px] px-8">

          {/* Eyebrow */}
          <p
            className="font-sans font-bold text-[12px] text-hkb-gold uppercase tracking-[0.20em] text-center mb-5 animate-fade-up"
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
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-500 opacity-70" />
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            className="font-sans font-normal text-[15px] leading-[1.7] text-slate-400 text-center mb-14 max-w-[520px] mx-auto animate-fade-up"
            style={{ animationDelay: "0.9s" }}
          >
            Whether it&apos;s a partnership, an acquisition opportunity, or an operational question — we&apos;d like to hear from you.
          </p>

          {/* Gold divider */}
          <div
            className="w-10 h-[2px] bg-hkb-gold mx-auto mb-14 animate-line-reveal origin-center"
            style={{ animationDelay: "0.75s" }}
          />

          {/* Form */}
          <ContactForm />

        </div>
      </main>
    </>
  );
}
