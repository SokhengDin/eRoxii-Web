# eRoxii website (Next.js 16, Tailwind v4, bun)

Production-ready marketing page for **eRoxii** (ElectRobonics Matrix and Innovative Integration).

## Stack
- **Next.js 16** (App Router, React 19.3), built and run with **bun**
- **Tailwind CSS v4** (PostCSS, `@theme` config)
- **TypeScript** strict mode
- **lucide-react** icons
- **next/font** with Noto Sans Khmer (Khmer and Latin)
- Fully bilingual EN / ខ្មែរ (client-side toggle, persisted to localStorage)

## Quick start
```bash
bun install
bun dev             # http://localhost:3000
bun run lint        # ESLint (flat config)
bun run build && bun start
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

© 2026 eRoxii · ElectRobonics Matrix and Innovative Integration

## Deploy
`docker compose up -d --build` builds the image with bun and runs `bun server.js` (Next standalone output).
The container joins the external `proxy_network` and only exposes port 3000 to it; the reverse proxy
routes eroxii.com to `eroxii-web:3000`. No host port is published.
