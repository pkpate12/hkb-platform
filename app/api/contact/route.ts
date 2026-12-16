import { NextResponse } from 'next/server';
import { BRAND, resolveDomain } from '@/lib/domain';
import { cameFrom, inquirySubject, validateInquiry, type ValidInquiry } from '@/lib/inquiry';

export const dynamic = 'force-dynamic';

const INQUIRY_INBOX = 'hkbhotelgroup@gmail.com';
const MAX_BODY_BYTES = 20_000;

type SendFailure = 'activation_required' | 'provider_rejected';

function json(
  body: { ok: boolean; error?: string; code?: string; detail?: string },
  status = 200,
) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function originAllowed(request: Request): boolean {
  const host = request.headers.get('host')?.toLowerCase();
  const origin = request.headers.get('origin');
  if (!host || !origin) return false;
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}

function formSubmitPayload(inquiry: ValidInquiry, domain: 'hotel' | 'investment', host: string) {
  return {
    name: inquiry.fullName,
    email: inquiry.email,
    phone: inquiry.phone || 'Not provided',
    message: inquiry.message,
    'Inquiry Type': inquiry.inquiryLabel,
    Site: BRAND[domain],
    'Came From': cameFrom(domain, host),
    _subject: inquirySubject(inquiry.inquiryLabel, inquiry.fullName),
    _replyto: inquiry.email,
    _template: 'table',
    _captcha: 'false',
  };
}

async function sendViaFormSubmit(
  inquiry: ValidInquiry,
  domain: 'hotel' | 'investment',
  host: string,
): Promise<{ ok: true } | { ok: false; code: SendFailure; detail: string }> {
  const hostname = host.split(':')[0].toLowerCase();
  const protocol = hostname === 'localhost' || hostname === '127.0.0.1' ? 'http' : 'https';
  const page = `${protocol}://${host}/contact`;

  let response: Response;
  try {
    response = await fetch(`https://formsubmit.co/ajax/${INQUIRY_INBOX}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: `${protocol}://${host}`,
        Referer: page,
      },
      body: JSON.stringify(formSubmitPayload(inquiry, domain, host)),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Network error';
    return { ok: false, code: 'provider_rejected', detail };
  }

  const raw = await response.text();
  let message = raw.slice(0, 300);
  let success = false;
  try {
    const parsed = JSON.parse(raw) as { success?: unknown; message?: unknown };
    if (typeof parsed.message === 'string' && parsed.message.trim()) message = parsed.message.trim();
    success = String(parsed.success).toLowerCase() === 'true';
  } catch {
    success = false;
  }

  if (response.ok && success) return { ok: true };
  if (/activat/i.test(message)) return { ok: false, code: 'activation_required', detail: message };
  return {
    ok: false,
    code: 'provider_rejected',
    detail: message || `HTTP ${response.status}`,
  };
}

export async function POST(request: Request) {
  if (!originAllowed(request)) {
    return json({ ok: false, error: "We couldn't send your inquiry. Please try again.", code: 'forbidden' }, 403);
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return json({ ok: false, error: 'Invalid inquiry.', code: 'validation' }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Message is too long.', code: 'validation' }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'Invalid inquiry.', code: 'validation' }, 400);
  }

  const validated = validateInquiry(body);
  if (!validated.ok) {
    return json({ ok: false, error: validated.error, code: 'validation' }, 400);
  }
  if (validated.honeypot) {
    return json({ ok: true });
  }

  const host = request.headers.get('host') ?? 'unknown';
  const domain = await resolveDomain();
  const sent = await sendViaFormSubmit(validated.inquiry, domain, host);

  if (!sent.ok) {
    console.error('[HKB Contact] FormSubmit rejected the inquiry', {
      code: sent.code,
      detail: sent.detail.slice(0, 300),
    });
    return json(
      {
        ok: false,
        error: "We couldn't send your inquiry. Please try again shortly.",
        code: sent.code,
        detail: sent.detail.slice(0, 300),
      },
      502,
    );
  }

  return json({ ok: true });
}
