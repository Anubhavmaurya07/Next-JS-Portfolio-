# Anubhav Maurya — Portfolio

Personal portfolio site built with the Next.js App Router.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Radix primitives · GSAP · React Query · Resend · Playwright

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev
```

Open <http://localhost:3000>.

> The app builds without `RESEND_API_KEY` — the contact endpoint simply returns
> `503` until one is set.

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | for the contact form | Resend API key |
| `CONTACT_FROM_EMAIL` | recommended | Verified sender. Defaults to Resend's sandbox address, which only delivers to your own verified inbox |
| `CONTACT_TO_EMAIL` | optional | Where enquiries land. Defaults to the address in `src/lib/site.ts` |
| `NEXT_PUBLIC_SITE_URL` | in production | Origin used for canonical URLs, OG tags and `sitemap.xml` |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright tests (builds, then serves on port 3217) |

## Structure

```
src/
  app/                 routes: / · /freelance · /projects (Work) · /resume · /contact
                       + api/emails; /services redirects to /freelance
    tokens.css         Studio design tokens (colour, type, space, motion)
    opengraph-image.tsx  social preview card, built at build time
    sitemap.ts / robots.ts
  components/          Header, Nav, Footer, Photo, Stats, HireLink, Wordmark
    home/              the Home hero and its pointer measure
    motion/            GSAP setup and shared reveals (gsap.ts, RiseHeading, …)
    studio/            Studio pieces: crop marks, redlines, metric guides
    ui/                Radix-based primitives restyled for Studio
  email/               React Email template for form submissions
  lib/site.ts          name, role, description, URL — single source of truth
  lib/clientWork.ts    freelance client jobs shown on /freelance
  lib/services.ts      services and packages (pricing.ts: India / International)
e2e/                   Playwright specs, one per page plus no-JS, motion, phone
```

### Adding a client screenshot

Save it as `public/work/<slug>.webp`, then give that job an
`image: { src, alt, width, height }` in [`src/lib/clientWork.ts`](src/lib/clientWork.ts),
with `width` and `height` read from the file itself (they size the picture and the
measurement printed under it). Until a job has one, its card shows a typeset stand-in.

Site identity lives in [`src/lib/site.ts`](src/lib/site.ts); metadata, the OG
card and the sitemap all read from it.

## Deployment

Deployed on Vercel. Set the environment variables above in the project settings.
