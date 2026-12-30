import 'server-only';
import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import postgres from 'postgres';
import type { Enquiry } from './schema';

// Postgres when DATABASE_URL is set (production). Otherwise a local file,
// which is enough for development but does not persist on Vercel.
let sql: ReturnType<typeof postgres> | null = null;
let ready: Promise<unknown> | null = null;

function db() {
  if (!process.env.DATABASE_URL) return null;
  if (!sql) {
    sql = postgres(process.env.DATABASE_URL, { max: 1, idle_timeout: 20 });
    ready = sql`
      create table if not exists enquiries (
        id         bigserial primary key,
        created_at timestamptz not null default now(),
        need       text not null,
        name       text not null,
        email      text not null,
        message    text not null,
        ip         text
      )`;
  }
  return sql;
}

/** Returns true when the enquiry is safely stored. Never throws. */
export async function storeEnquiry(e: Enquiry, ip: string | null): Promise<boolean> {
  try {
    const client = db();
    if (client) {
      await ready;
      await client`insert into enquiries (need, name, email, message, ip)
                   values (${e.need}, ${e.name}, ${e.email}, ${e.message}, ${ip})`;
      return true;
    }
    const dir = join(process.cwd(), '.data');
    await mkdir(dir, { recursive: true });
    await appendFile(
      join(dir, 'enquiries.jsonl'),
      JSON.stringify({ ...e, ip, at: new Date().toISOString() }) + '\n',
    );
    return true;
  } catch (err) {
    console.error('[contact] store failed', err);
    return false;
  }
}
