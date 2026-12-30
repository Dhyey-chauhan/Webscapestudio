'use server';
import { headers } from 'next/headers';
import { storeEnquiry } from '@/lib/db';
import { mailEnquiry } from '@/lib/mail';
import { enquirySchema } from '@/lib/schema';

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: 'invalid'; errors: Record<string, string> }
  | { ok: false; reason: 'limited' | 'failed' };

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Per server instance. Enough to slow a script down; not a hard guarantee.
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function sendEnquiry(input: {
  need: string;
  name: string;
  email: string;
  message: string;
  company: string; // hidden trap field
  startedAt: number;
}): Promise<ContactResult> {
  // Bots fill the hidden field or submit instantly. Pretend it worked.
  if (input.company || Date.now() - input.startedAt < MIN_FILL_MS) return { ok: true };

  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      errors[key] ??= issue.message;
    }
    return { ok: false, reason: 'invalid', errors };
  }

  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0].trim() || h.get('x-real-ip') || null;
  if (ip && limited(ip)) return { ok: false, reason: 'limited' };

  // Store first, then email: a mail failure must never lose a lead.
  const stored = await storeEnquiry(parsed.data, ip);
  const mailed = await mailEnquiry(parsed.data);
  return stored || mailed ? { ok: true } : { ok: false, reason: 'failed' };
}
