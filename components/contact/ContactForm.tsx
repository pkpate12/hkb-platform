'use client';

import { useState } from 'react';

const INQUIRY_TYPES = [
  { id: 'acquisitions', label: 'Acquisitions / Off-Market Deal', placeholder: 'Share the asset, market, and any deal details you can (OM, pricing guidance, timing)...' },
  { id: 'capital', label: 'Co-Investment / Capital', placeholder: 'Tell us about your investment criteria or capital partnership interest...' },
  { id: 'management', label: 'Hotel Management / Operations', placeholder: 'Tell us about the hotel(s) and the management support you are looking for...' },
  { id: 'general', label: 'Media / General', placeholder: 'How can we help?' },
] as const;
type InquiryType = (typeof INQUIRY_TYPES)[number]['id'];

interface FormData {
  inquiryType: InquiryType;
  fullName: string;
  phone: string;
  email: string;
  message: string;
}

const INITIAL: FormData = { inquiryType: 'acquisitions', fullName: '', phone: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log('[HKB Contact] Inquiry submitted:', form);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        {/* Gold checkmark */}
        <div className="w-16 h-16 rounded-full border border-hkb-silver-dark flex items-center justify-center mx-auto mb-8">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-display font-bold italic text-[28px] text-hkb-white mb-3">
          Thank You.
        </h3>
        <p className="font-sans font-normal text-[15px] text-hkb-text-body mb-10">
          Your inquiry has been received. We&apos;ll be in touch shortly.
        </p>
        <button
          onClick={() => { setForm(INITIAL); setSubmitted(false); }}
          className="font-sans font-semibold text-[12px] uppercase tracking-[0.12em] text-hkb-white/40 hover:text-hkb-silver-light transition-colors duration-300 cursor-pointer border-none bg-transparent"
        >
          Send Another →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Inquiry type — fast-track routing (LOCAL PREVIEW) */}
      <fieldset className="border-0 p-0 m-0 mb-10 min-w-0">
        <legend className="font-sans font-bold text-[10px] uppercase tracking-[0.16em] text-hkb-white/30 mb-4 p-0">
          Inquiry Type
        </legend>
        <div role="radiogroup" className="hkb-tilt-grid grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INQUIRY_TYPES.map((t) => {
            const active = form.inquiryType === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setForm((prev) => ({ ...prev, inquiryType: t.id }))}
                data-tilt="5"
                className={`hkb-tile hkb-chip text-left min-h-12 px-4 py-3 font-sans font-semibold text-[12px] uppercase tracking-[0.1em] cursor-pointer ${
                  active ? 'is-active text-hkb-white' : 'text-hkb-white/55 hover:text-hkb-white/85'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Row: Full Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-10">
        <div className="flex flex-col">
          <label className="font-sans font-bold text-[10px] uppercase tracking-[0.16em] text-hkb-white/30 mb-3">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="John Smith"
            required
            className="bg-transparent border-0 border-b border-white/20 outline-none text-hkb-white text-[15px] font-sans placeholder:text-hkb-white/25 py-3 transition-all duration-300 focus:border-hkb-silver-dark focus:shadow-[0_1px_0_0_#D1D5DB]"
          />
        </div>
        <div className="flex flex-col">
          <label className="font-sans font-bold text-[10px] uppercase tracking-[0.16em] text-hkb-white/30 mb-3">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className="bg-transparent border-0 border-b border-white/20 outline-none text-hkb-white text-[15px] font-sans placeholder:text-hkb-white/25 py-3 transition-all duration-300 focus:border-hkb-silver-dark focus:shadow-[0_1px_0_0_#D1D5DB]"
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col mb-10">
        <label className="font-sans font-bold text-[10px] uppercase tracking-[0.16em] text-hkb-white/30 mb-3">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="john@company.com"
          required
          className="bg-transparent border-0 border-b border-white/20 outline-none text-hkb-white text-[15px] font-sans placeholder:text-hkb-white/25 py-3 transition-all duration-300 focus:border-hkb-silver-dark focus:shadow-[0_1px_0_0_#D1D5DB]"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col mb-14">
        <label className="font-sans font-bold text-[10px] uppercase tracking-[0.16em] text-hkb-white/30 mb-3">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder={INQUIRY_TYPES.find((t) => t.id === form.inquiryType)?.placeholder}
          rows={4}
          required
          className="bg-transparent border-0 border-b border-white/20 outline-none text-hkb-white text-[15px] font-sans placeholder:text-hkb-white/25 py-3 resize-none transition-all duration-300 focus:border-hkb-silver-dark focus:shadow-[0_1px_0_0_#D1D5DB]"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full min-h-11 py-3 bg-silver-gradient text-hkb-black font-sans font-bold text-[12px] uppercase tracking-[0.15em] rounded-none cursor-pointer transition-all duration-300 hover:opacity-90"
      >
        Send Inquiry
      </button>
    </form>
  );
}
