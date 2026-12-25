# Optexia Consulting Group — Website

A modern, multi-page marketing site for a management & strategy consultancy, built with **Next.js (App Router) + TypeScript + Tailwind CSS**.

Design direction: deep **forest green** surfaces with a bright **lime** accent, bold **Space Grotesk** headlines over **Inter** body text, full-width **mega-menu** navigation (Industries & Capabilities), and accessible, responsive layouts.

## Prerequisites

You need **Node.js 18.18+** (Node 20 LTS recommended). It is **not currently installed on this machine**.

Install it, then verify:

```bash
node -v
npm -v
```

> macOS options: download the LTS installer from nodejs.org, or `brew install node`, or use `nvm` (`nvm install --lts`).

## Run locally

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx          Root layout: fonts, header, footer, metadata
  page.tsx            Home
  globals.css         Theme tokens, base styles, component classes
  industries/page.tsx
  capabilities/page.tsx
  insights/page.tsx
  about/page.tsx
  contact/page.tsx
components/
  Header.tsx          Sticky nav + Industries/Capabilities mega-menus + mobile menu
  Footer.tsx          CTA band + link columns
  PageHero.tsx        Reusable dark banner for inner pages
  ContactForm.tsx     Accessible contact form (client)
  Reveal.tsx          Scroll-reveal wrapper (respects reduced motion)
  Icons.tsx           Inline SVG icons + logo + hero artwork
  sections/           Home-page sections (Hero, CardGrid, Stats, Approach, …)
lib/
  content.ts          SINGLE SOURCE OF TRUTH — all copy, nav, lists, stats
```

## Editing content

Almost everything is data-driven from **`lib/content.ts`** — company details, navigation, the 8 Capabilities, 8 Industries, insights, stats, leadership, and values. Change it there and every page + menu updates.

Per-section long-form copy lives in the relevant page:
- Capability detail paragraphs → `app/capabilities/page.tsx` (`detail` map)
- Industry detail paragraphs → `app/industries/page.tsx` (`detail` map)

## Still to wire up (next steps)

- **Contact form** currently simulates a submit (no backend). Connect it to an email API / CRM / form service in `components/ContactForm.tsx`.
- **Insights** link to a single placeholder route — add real article pages (e.g. `app/insights/[slug]/page.tsx`) when you have content.
- Replace placeholder **client logos** and **leadership** initials with real assets.
- Add real **Open Graph / favicon** images.

## Theme tokens

Colors and fonts are defined in `tailwind.config.ts` (`forest`, `lime`, `paper`, `ink`, `line`) and `app/globals.css`. Adjust the palette there to rebrand.
