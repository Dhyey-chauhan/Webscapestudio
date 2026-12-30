# WebScapeStudio website

One-page studio site built from `../ui_design.md`, `../implementation.md` and `../content.md`.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

`/kit` shows every UI part on all five backgrounds (hidden from search engines).

## Where things live

| What | Where |
|---|---|
| All copy | `src/content/sections.ts`, `src/content/concepts.ts`, `src/content/site.ts` |
| Colours, type, motion tokens | `src/app/globals.css` |
| Sections | `src/components/home/` |
| Header, menu, loader, footer | `src/components/layout/` |
| Contact form server code | `src/app/actions/contact.ts`, `src/lib/db.ts`, `src/lib/mail.ts` |

## Images

Everything in `public/concepts`, `public/deliverables` and `public/team` is a **placeholder**
drawn by `scripts/placeholders.mjs`. Replace each file with a real export of the same name and
ratio (hero screens 4:5 or 8:5 at 1000px wide, cards 16:10.4 at 1800px, What You Get 4:4.7 at
1200px, portraits 3:4 at 1100px). The build fails if an image or its alt text is missing, or if
the concepts give fewer than 12 hero screens.

## Before launch

Copy `.env.example` and fill it in: the domain, a Postgres database for enquiries, and Resend
for email. Without a database and email settings, enquiries are only saved to a local file.
