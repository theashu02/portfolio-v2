# Ashutosh Chauhan — Developer Portfolio

A modular, accessible, cold-palette developer portfolio built for **Ashutosh Chauhan** (Software Engineer · Distributed Systems, Cloud-Native Backend & AI Applications) using **Next.js 16 (App Router, TypeScript)**, **Tailwind CSS v4**, **shadcn/ui (`@base-ui/react`)**, **Motion (`motion/react`)**, **Lenis**, and **React Hook Form + Zod**.

## Features & Architecture

- **Flat Cold Color System**: Pure solid fills in light (`#FFFFFF`, `#F0F7FF`, `#E0F2FE`, `#CCFBF1`, `#E0E7FF`, `#DBEAFE`) and dark (`#0B1220`, `#111827`, `#060B14`) modes, accented with `#2563EB` (blue) and `#06B6D4` (cyan) — zero gradients, glows, glassmorphism, or warm colors.
- **9 Modular Sections**:
  1. Hero with staggered headline reveal & floating interactive project workbench mockup
  2. Infinite horizontal Tech Stack marquee (pauses on hover & focus)
  3. 4-card Engineering Capabilities grid
  4. 3-card Impact & Recognition highlights row
  5. Dark-band About + animated stat counters + scroll-parallax workspace visual
  6. Filterable Projects showcase (`Tabs` + tech badges + GitHub/live links)
  7. Experience & Education feature-list tabs + production reliability stats strip
  8. Closing Contact band with copy-email action & validated `react-hook-form` + `zod` form (`/api/contact`)
  9. Multi-column Mega Footer
- **Server-First & Code-Split**: Server Components by default; Client islands only for animations, theme toggle, tabs, mobile sheet, and form handling, with dynamic imports for Lenis smooth scrolling and the contact form.
- **SEO & Accessibility**: Next.js Metadata API, `opengraph-image.tsx`, `icon.tsx`, `sitemap.ts`, `robots.ts`, `themeColor`, JSON-LD `Person` schema, `next/image` (AVIF/WebP), single `H1`, skip link, keyboard focus rings, and `prefers-reduced-motion` support.

## Folder Structure

```text
app/
  api/contact/route.ts   # Zod-validated contact form endpoint
  globals.css            # Cold palette CSS tokens & GPU marquee/card utilities
  icon.tsx               # Dynamic monogram favicon
  layout.tsx             # Fonts, Metadata, Viewport, ThemeProvider, Navbar, Footer
  opengraph-image.tsx    # Dynamic 1200x630 OG image
  page.tsx               # 9-section composition + JSON-LD Person schema
  robots.ts              # Robots metadata route
  sitemap.ts             # Cached sitemap metadata route
components/
  animations/            # Lenis scroller & Motion primitives
  sections/              # Modular section components
  ui/                    # shadcn/ui components
data/
  portfolio.ts           # Typed central content configuration
lib/
  card-tones.ts          # Shared cold card tone mapper
  validations/contact.ts # Shared Zod schema
public/images/           # Optimized portfolio visuals
```

## Setup Commands (From Scratch)

```bash
# 1. Create the Next.js App Router project
npx create-next-app@latest portfolio-v2 --typescript --tailwind --eslint --app --turbopack

# 2. Initialize shadcn/ui
npx shadcn@latest init

# 3. Add shadcn/ui components
npx shadcn@latest add button card badge sheet input textarea label separator tooltip tabs

# 4. Install animation, smooth-scroll, theme, and form dependencies
npm install motion lenis react-hook-form zod @hookform/resolvers next-themes
```

## Local Development & Production Build

```bash
# Install dependencies (Bun or npm)
bun install
# or: npm install

# Start development server
bun dev
# or: npm run dev

# Typecheck & lint
bunx tsc --noEmit
bun run lint

# Build for production & run locally
bun run build
bun run start
```

## Customizing Content

Edit [`data/portfolio.ts`](./data/portfolio.ts) to replace the placeholder profile, stats, experience, education, project links, and contact details. Update `site.canonicalUrl` before deploying so canonical links, `sitemap.xml`, `robots.txt`, and Open Graph tags point to your domain.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new) (or run `npx vercel`).
3. Keep the default Next.js build settings (`next build`).
4. Optionally connect [`app/api/contact/route.ts`](./app/api/contact/route.ts) to an email provider (Resend, Postmark, or SES) via environment variables before going live.
