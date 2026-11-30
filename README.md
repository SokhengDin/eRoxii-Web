# eRoxii Landing Page — Next.js 15 + Tailwind v4

Production-ready marketing page for **eRoxii** (ElectRobonics Matrix and Innovative Integration).

## Stack
- **Next.js 15** (App Router, React 19)
- **Tailwind CSS v4** (PostCSS, `@theme` config)
- **TypeScript** strict mode
- **lucide-react** icons
- **next/font** with Noto Sans Khmer (Khmer and Latin)
- Fully bilingual EN / ខ្មែរ (client-side toggle, persisted to localStorage)

## Quick start
```bash
pnpm install        # or npm install / yarn
pnpm dev            # http://localhost:3000
pnpm build && pnpm start
```

## Project structure
```
app/
  layout.tsx          SEO metadata, JSON-LD, Noto Sans Khmer, shared header and footer
  page.tsx            Team home: products, how we work, partners, blog, contact
  parking/page.tsx    Parking ALPR: role tour with real screens, hard cases, cash controls, AI
  globals.css         Tailwind v4 theme (the same look as the product showcases)
components/
  Nav.tsx             Sticky header, KM / EN switch, mobile menu
  Footer.tsx          Products, contacts (CONTACT is shared with the pages)
  ui.tsx              Section, Card, Stat, Feature, IconTile, Pill, ButtonLink, Shot
lib/
  i18n.tsx            LangProvider, useLang, usePick ({ km, en } text pairs)
public/
  logo.png, og-image.png
  shots/              Real screens of the parking app (eroxii-alpr-app)
```

## SEO included
- Title/description/keywords, canonical `https://eroxii.com/`
- Full Open Graph + Twitter Card (`summary_large_image`)
- `Organization` JSON-LD with contact endpoints
- `alternates.languages` for en / km
- `theme-color`, icons, robots index/follow

## Contact (in footer + JSON-LD)
- din.sokheng08@gmail.com
- klengvireak@gmail.com
- +855 011 542 766
- Phnom Penh, Cambodia

## Deployment
Drop onto **Vercel** (`vercel`) — zero config. Works on any Node 20+ host.

---
© 2026 eRoxii · ElectRobonics Matrix and Innovative Integration
