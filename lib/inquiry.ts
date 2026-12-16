export const INQUIRY_TYPES = [
  {
    id: 'acquisitions',
    label: 'Acquisitions / Off-Market Deal',
    placeholder:
      'Share the asset, market, and any deal details you can (OM, pricing guidance, timing)...',
  },
  {
    id: 'capital',
    label: 'Co-Investment / Capital',
    placeholder: 'Tell us about your investment criteria or capital partnership interest...',
  },
  {
    id: 'management',
    label: 'Hotel Management / Operations',
    placeholder: 'Tell us about the hotel(s) and the management support you are looking for...',
  },
  {
    id: 'general',
    label: 'Media / General',
    placeholder: 'How can we help?',
  },
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number]['id'];

export type ValidInquiry = {
  inquiryType: InquiryType;
  inquiryLabel: string;
  fullName: string;
  phone: string;
  email: string;
  message: string;
};

export type ValidateResult =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; inquiry: ValidInquiry }
  | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LINE_BREAK = /[\r\n]/;
const UNPRINTABLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function inquirySubject(label: string, name: string): string {
  return `HKB Website Inquiry - ${label} - ${name}`.slice(0, 200);
}

export function cameFrom(domain: 'hotel' | 'investment', host: string): string {
  const hostname = host.split(':')[0].toLowerCase();
  const bare = hostname.replace(/^www\./, '');
  const production =
    (domain === 'hotel' && bare === 'hkbhotelgroup.com') ||
    (domain === 'investment' && bare === 'hkbinvestmentgroup.com');
  if (production) return bare;
  const site = domain === 'investment' ? 'hkbinvestmentgroup.com' : 'hkbhotelgroup.com';
  return `${site} via ${hostname || 'unknown host'}`;
}

export function validateInquiry(input: unknown): ValidateResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, error: 'Invalid inquiry.' };
  }

  const body = input as Record<string, unknown>;
  const trap = body.hkb_hp;
  const tripped = typeof trap === 'string' ? trap.trim() !== '' : trap != null;
  if (tripped) return { ok: true, honeypot: true };

  const match = INQUIRY_TYPES.find((type) => type.id === body.inquiryType);
  if (!match) return { ok: false, error: 'Choose an inquiry type.' };

  const fullName = text(body.fullName);
  if (!fullName || fullName.length > 120 || LINE_BREAK.test(fullName) || UNPRINTABLE.test(fullName)) {
    return { ok: false, error: 'Enter your full name.' };
  }

  const email = text(body.email);
  if (!email || email.length > 254 || LINE_BREAK.test(email) || !EMAIL.test(email)) {
    return { ok: false, error: 'Enter a valid email address.' };
  }

  const phone = text(body.phone);
  if (phone.length > 40 || LINE_BREAK.test(phone) || UNPRINTABLE.test(phone)) {
    return { ok: false, error: 'Enter a valid phone number.' };
  }

  const message = text(body.message);
  if (!message || message.length > 5000 || UNPRINTABLE.test(message)) {
    return { ok: false, error: 'Enter a message.' };
  }

  return {
    ok: true,
    honeypot: false,
    inquiry: {
      inquiryType: match.id,
      inquiryLabel: match.label,
      fullName,
      phone,
      email,
      message,
    },
  };
}
