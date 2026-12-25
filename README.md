# Vidhya Vriksham Academy — academy website

A complete, responsive website for **Vidhya Vriksham Academy** — music classes (veena, Carnatic vocal, keyboard), academic coaching (Tamil, Mathematics for Classes 10–12, Engineering Mathematics) and a supportive yoga program for children with special needs.

Built with Next.js 16 (App Router), Tailwind CSS v4, Fraunces + Manrope fonts, Drizzle ORM on Neon Postgres.

## Running locally

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:3000`. Enquiries require `DATABASE_URL` (provided by the connected Neon integration). In v0, the preview runs automatically.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero, introduction, three divisions, featured courses, values, teaching philosophy, testimonials (placeholders), enquiry CTA |
| `/music` | Music Academy with full details for Veena, Carnatic Vocal and Keyboard |
| `/academics` | Academic Education: Tamil Ilakkanam, Tamil Mozhi, Mathematics (Classes 10, 11 & 12), Engineering Mathematics — school and university mathematics clearly separated |
| `/yoga` | Yoga for Children with Special Needs, including the parent enquiry form |
| `/about` | About, draft vision & mission, core values, contact person, faculty placeholder |
| `/contact` | Academy details and the general enquiry form |
| `/enquire/[slug]` | Course-specific enquiry page (one per course) |
| `/api/enquiries` | `POST` endpoint that validates and stores enquiries |

## Editing content

### Academy details — `lib/site.ts`

- `email`, `contactPerson`, `location` — already set. The academy has no phone or WhatsApp number, and no class hours are published.

### Courses — `lib/courses.ts`

All course copy (names, taglines, descriptions, “What you will learn”, levels, “Who it is for”, images) lives in this one file. Course pages, featured cards, the enquiry dropdowns and the enquiry pages all read from it.

- Set `featured: true` to show a course on the home page.
- Add a new course by adding an object plus an image under `public/images/`.
- The yoga course includes a `note` (disclaimer for parents) that renders on the yoga and enquiry pages.

### Placeholders to replace before launch

1. **Testimonials** — the home page shows three clearly marked placeholder cards in `components/home/home-testimonials.tsx`. Replace the text with real words from students and parents.
2. **Vision & mission** — `app/about/page.tsx` (marked as draft statements).
3. **Faculty profiles** — `app/about/page.tsx` has a placeholder card for teacher names and qualifications.
4. **Fees, batch dates** — intentionally not invented anywhere on the site. Add them once the academy confirms them.
5. **Enquiry notification** — enquiries are saved to the database (see below). Nothing emails the academy automatically yet; checking the database is how enquiries are read.

## Enquiries (Neon + Drizzle)

Enquiries are stored in the `enquiries` table in the connected Neon database:

```sql
CREATE TABLE enquiries (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL DEFAULT '',
  course_slug text NOT NULL DEFAULT '',
  course_name text NOT NULL DEFAULT '',
  learner_level text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  source text NOT NULL DEFAULT 'contact',
  created_at timestamptz NOT NULL DEFAULT now()
);
```

- Schema: `lib/db/schema.ts` · Client: `lib/db/index.ts` · Validation (shared by client and server): `lib/enquiries.ts`
- Route: `app/api/enquiries/route.ts` — validates every field, allows only known courses and levels, derives the course name on the server, includes a hidden honeypot field and basic per-IP rate limiting (6 submissions per 10 minutes).
- The form shows a success message **only after** the row is saved, and includes the reference number (e.g. `RA-0012`).

To read enquiries in the Neon console / SQL editor:

```sql
SELECT id, created_at, name, email, phone, course_name, learner_level, message
FROM enquiries
ORDER BY created_at DESC;
```

To remove the single test enquiry created during verification:

```sql
DELETE FROM enquiries WHERE email = 'website-test@example.com';
```

## Site URL

Optional: set `NEXT_PUBLIC_SITE_URL` to the production domain (used for canonical URLs, sitemap and Open Graph metadata). Without it, the site falls back to Vercel's production URL.

## Design system

- Colours and fonts are defined once in `app/globals.css` (ivory background, cream surfaces, deep navy, muted gold). Use the semantic Tailwind tokens (`bg-primary`, `text-muted-foreground`, `text-gold-ink`, …) rather than raw colours.
- Each division has its own visual character while sharing the palette: Music uses navy sections with arched imagery; Academics uses cream cards over ruled paper; the Yoga program uses soft rounded shapes.
- Images live in `public/images/` and are generated for this site. Replace them with real photographs when available.

## Accessibility & SEO

- Skip link, landmark elements, labelled form fields with inline error messages, `aria-invalid`/`aria-describedby`, keyboard-accessible mobile menu with focus return and Escape to close.
- Per-page metadata, canonical URLs, Open Graph/Twitter tags, `sitemap.xml`, `robots.txt` and a custom favicon (`app/icon.svg`).
- Security headers (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, report-only CSP) are configured in `next.config.mjs`.
