# Amelia & Robert — Luxury Wedding E-Invitation

A custom-designed, luxury digital wedding e-invitation built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, and Zod. Inspired by fine cotton-paper wedding stationery, it features a tactile, click-to-open 3D envelope experience followed by an editorial wedding website.

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion (with `prefers-reduced-motion` support)
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form + Zod (`@hookform/resolvers`)
- **Typography**: `next/font/google` (`Cormorant Garamond`, `Inter`, `Great Vibes`)
- **Images**: `next/image`

---

## Getting Started Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file to `.env.local` and set your canonical site URL (used for Open Graph & WhatsApp link previews):

```bash
cp .env.example .env.local
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## Customizing Wedding Information

All names, dates, times, timezone, venue details, story milestones, events, gallery photos, RSVP options, and SEO metadata live in a single source of truth:

- [`src/data/wedding.ts`](src/data/wedding.ts)

Update `wedding.couple`, `wedding.ceremonyIso`, `wedding.venue`, `wedding.events`, `wedding.story`, `wedding.gallery`, and `wedding.seo` in that file. The countdown, envelope wax seal initials, invitation card, hero, events, and footer all read directly from `wedding`.

---

## Adding or Replacing Wedding Photos

Local wedding images are stored in `public/images/`:

- `public/images/wedding/couple-hero.jpg` — Hero portrait
- `public/images/wedding/couple-story.jpg` — Our Story portrait
- `public/images/wedding/venue-ballroom.jpg` — Venue showcase photo
- `public/images/gallery/gallery-1.jpg` ... `gallery-6.jpg` — Photo Gallery
- `public/og-image.jpg` — WhatsApp / Open Graph social preview image

Replace any image file with your own high-resolution `.jpg` or `.webp` photo, or add new entries to `wedding.gallery` in `src/data/wedding.ts`.

---

## Connecting a Real RSVP Backend

By default, [`src/lib/rsvp-service.ts`](src/lib/rsvp-service.ts) uses a **mock submission handler** that simulates a network request and **does not permanently save responses**.

To persist RSVPs in production:

1. Create a Next.js Route Handler at `src/app/api/rsvp/route.ts` (or connect directly to Supabase / Firebase).
2. Validate the incoming JSON payload on the server with Zod.
3. Store the record in your database (e.g. Supabase `rsvps` table or Firestore `rsvps` collection).
4. Update `submitRsvp()` in `src/lib/rsvp-service.ts` to `fetch("/api/rsvp", { method: "POST", ... })`.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel **Project Settings → Environment Variables** to your production domain (e.g. `https://yourwedding.com`) so WhatsApp & Open Graph previews resolve cleanly.
4. Click **Deploy**.
