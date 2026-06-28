# FrameSoft Inc. — Agency Portfolio

A premium, high-tech agency portfolio + web app. Dark-mode, glassmorphic,
neon-accented, with a 3D interactive hero and Supabase-backed forum, reviews
and contact form.

## Stack

| Concern      | Choice                                   |
| ------------ | ---------------------------------------- |
| Framework    | Next.js 16 (App Router, TypeScript)      |
| Styling      | Tailwind CSS v4 + custom glass utilities |
| Animation    | Framer Motion                            |
| 3D           | React Three Fiber + Drei + three.js      |
| Backend / DB | Supabase (Postgres)                      |
| Icons        | lucide-react                             |

## Getting started

```bash
npm install
cp .env.local.example .env.local   # optional — runs on mock data without it
npm run dev
```

Open http://localhost:3000.

> Without Supabase env vars the app uses mock data from `src/lib/data.ts`.
> Forms still validate and the API routes respond, so the full UX works locally.

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx              # Root layout: fonts, Navbar, Footer, metadata
│  ├─ page.tsx                # Home: Hero + Services + Projects + CTA
│  ├─ globals.css             # Theme tokens + glass/neon utilities
│  ├─ about/page.tsx
│  ├─ forum/page.tsx
│  ├─ reviews/page.tsx
│  ├─ faq/page.tsx
│  ├─ contact/page.tsx
│  └─ api/
│     ├─ forum/route.ts       # GET list / POST thread
│     ├─ reviews/route.ts     # GET list / POST review
│     └─ contact/route.ts     # POST message
├─ components/
│  ├─ layout/                 # Navbar (glass, magnetic CTA), Footer
│  ├─ ui/                     # MagneticButton, GlassCard, FloatingInput, …
│  ├─ three/HeroCanvas.tsx    # R3F particle wave + floating shapes
│  ├─ sections/               # Hero, Services (Bento), Projects (Bento), CTA
│  ├─ forum/ForumBoard.tsx
│  ├─ reviews/                # ReviewsMasonry, ReviewForm
│  ├─ faq/FaqAccordion.tsx
│  └─ contact/ContactForm.tsx
└─ lib/
   ├─ supabase/               # client.ts (browser) + server.ts (API)
   ├─ data.ts                 # Seed/mock content
   ├─ types.ts
   └─ motion.ts               # Shared Framer variants
```

## Supabase schema

The API routes expect these tables (enable RLS + insert policies for the
public forms):

```sql
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique, name text, description text, "threadCount" int default 0
);
create table threads (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id),
  title text, author text, excerpt text,
  replies int default 0, created_at timestamptz default now()
);
create table reviews (
  id uuid primary key default gen_random_uuid(),
  author text, role text, company text, body text,
  rating int check (rating between 1 and 5),
  created_at timestamptz default now()
);
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text, email text, message text, created_at timestamptz default now()
);
```

## Design language

- **Glassmorphism** — `glass` utility: translucent bg, 1px light border, blur.
- **Neon accents** — violet `--accent` + cyan `--accent-2`, with `text-gradient`
  and `text-glow` utilities.
- **Bento grids** — Services and Projects use responsive `col-span` layouts.
- **Magnetic buttons** — primary CTAs ease toward the cursor and glow on hover.
- Respects `prefers-reduced-motion`.
