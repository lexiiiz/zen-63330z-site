# 63330Z ZEN — Team Website (Next.js + Tailwind)

A pixel-cute + tech-clean single-page team site for **VEX IQ 63330Z ZEN**.

Included sections:
- **Team members** (cards + tags)
- **Competition intro** + **interactive scoring calculator** (editable scoring items)
- **Robot versions** (timeline cards)
- **Videos** (2 embedded YouTube videos)
- **Awards** (grid)

Extras:
- Scroll-reveal animations (Framer Motion)
- Hover glow + pixel shadows
- Optional cursor sparkles

---

## Run locally

```bash
npm i
npm run dev
```

Open:
- http://localhost:3000

---

## Where to edit text + links

All editable content is centralized in:
- `lib/content.ts`

That file contains:
- Team name / season / tagline
- Members list
- Scoring items
- Robot versions list
- Awards list
- YouTube video IDs

---

## Replace images (placeholders)

Current placeholder images are stored in:
- `public/placeholders/`

You can either:
1) Replace the files (keep the same filenames), or
2) Put your own images in `/public/...` and update the paths in `lib/content.ts`

---

## Update the two embedded videos

In `lib/content.ts`, update:
- `VIDEOS.featuredVideoIds`

Example:
```ts
featuredVideoIds: ["VIDEO_ID_1", "VIDEO_ID_2"],
```

How to find a video ID:
- Open the video URL → it looks like `youtube.com/watch?v=VIDEO_ID`

---

## About “auto-fetching” team info from the internet

Yes, it’s *possible*, but it usually requires a stable data source (API) and sometimes an API key.

Common approaches:
- **RobotEvents API** (if available to your account / event) to pull awards, events, rankings
- A **manual JSON file** that you update (simple + reliable)
- A scheduled job (e.g., Vercel Cron) that refreshes cached data daily

This template is set up to work **offline-first** (edit `lib/content.ts`).
If you want, you can add an API route later (e.g. `app/api/...`) and swap the static lists for fetched data.

---

## Customize the look

Main colors are defined in:
- `tailwind.config.ts`

Global styles (scanlines, sparkles, pixel grid) live in:
- `app/globals.css`

Remove cursor sparkles:
- Delete `<CursorSparkles />` from `app/layout.tsx`

---

## Deploy

Easiest:
- Push to GitHub → import into Vercel → deploy.

# zen-63330z-site
# zen-63330z-site
# zen-63330z-site
# zen-63330z-site
# zen-63330z-site
# zen-63330z-site
# zen-63330z-site
