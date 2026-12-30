import 'server-only';
import type { Enquiry } from './schema';

/**
 * Sends the enquiry through Resend's HTTP API when RESEND_API_KEY, CONTACT_TO
 * and CONTACT_FROM are set. The visitor's text only ever goes in the body,
 * never in a header. Returns true when sent. Never throws.
 */
export async function mailEnquiry(e: Enquiry): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return false;

  const body = [
    `What they need: ${e.need}`,
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    '',
    e.message,
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, subject: `New website enquiry: ${e.need}`, text: body }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error('[contact] mail failed', res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error('[contact] mail failed', err);
    return false;
  }
}
