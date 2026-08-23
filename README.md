# Kafix Digital — Website

Production-ready Next.js site for Kafix Digital, built to the brand's premium
SaaS-style design brief (Stripe / Linear / Vercel-level polish).

## Tech Stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (scroll/entrance animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the site.

## Project Structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Assembles all sections in order
  globals.css         Tailwind theme tokens (brand colors, fonts)

components/
  layout/             Nav, Footer
  sections/            Hero, GrowthStory, TrustedBy, Services, WhyKafix,
                        CaseStudies (carousel), Process, Industries,
                        Testimonials, FAQ (accordion), BookCall (Calendly)
  ui/                  Reusable Button, SectionHeading

lib/
  data.ts              All site content (services, case studies, FAQs, etc.)
  constants.ts         Calendly URL, contact email, nav links
  utils.ts             cn() class-merge helper

public/images/
  case-studies/        Real campaign dashboard screenshots
  growth-story/         3-month growth story chart screenshots
```

## Editing Content

Almost all copy and data lives in `lib/data.ts` and `lib/constants.ts` —
update case study numbers, FAQs, testimonials, services, or the Calendly
link there without touching component code.

## Build for Production

```bash
npm run build
npm run start
```

## Notes
- The Calendly booking section uses a live iframe embed on desktop and a
  "Book a Call" button (opens Calendly in a new tab) on mobile, since
  inline calendar iframes don't render well on small screens.
- Real case study screenshots are optimized JPGs served through Next's
  built-in image optimizer (`next/image`) — no external image hosting
  needed.
- Google Fonts (Inter, Plus Jakarta Sans) are loaded via standard `<link>`
  tags in the document head rather than `next/font/google`, so the fonts
  load at runtime in the browser; this avoids any build-time dependency on
  reaching fonts.googleapis.com.
Deployment update
