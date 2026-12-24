# APEX MMA Club — Website

Website for **APEX MMA Club** (brand: APEX Fight Series), 57 T. Iosebidze St, Saburtalo, Tbilisi — open since December 6, 2026. Built with Next.js (App Router), TypeScript, and Tailwind CSS. Fully static — no backend, no auth, no payments.

## Stack

- **Next.js 16** (App Router) — the brief asked for Next.js 14, but `create-next-app` now scaffolds Next 16 by default; the App Router structure and every convention used here are unchanged, so nothing in the brief is affected.
- **TypeScript**
- **Tailwind CSS v4** (CSS-first config via `@theme` in `app/globals.css` — there is no `tailwind.config.js`)
- **lucide-react** for icons (a couple of icons, like Instagram, were removed from lucide-react upstream — see `components/icons/`)
- Client-side i18n (EN / KA) via React Context + `localStorage`, no routing library

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Project Structure

```
lib/site-config.ts        ★ Single source of truth for all real gym info:
                          name, address (EN/KA), phones, socials, map, opening
                          date, slogans, about text, disciplines, coaches,
                          fighters, gallery photos — plus still-unknown values
                          (prices, hours, schedule, email). Search "TODO(fill)".
app/                      Routes. Each page.tsx is a thin server component that
                          sets metadata; markup lives in components/pages/*.
                          layout.tsx also renders the SportsClub JSON-LD.
                          robots.ts / sitemap.ts generate SEO files.
components/
  Navbar.tsx, Footer.tsx  Site chrome (phones, address, socials from config)
  carousels/ArcCarousel   Home "7 disciplines" arc focus carousel
  carousels/GalleryRing   Home 3D image ring + lightbox
  carousels/Fallbacks     Server-rendered placeholders (same size) shown until
                          the carousels are scrolled near (components/InView)
  effects/HexGridBackground  Canvas background
  ui/                     AngularButton, PageHero, PhoneButtons, LogoMark
  icons/                  Instagram, TikTok, discipline icon map
  pages/*Content.tsx      Per-page content (client components for EN/KA)
lib/i18n/translations.ts  UI wording only (headings, buttons) in EN + KA
public/logo.png, og-image.png
```

## Filling in the remaining info

Everything still unknown lives in `lib/site-config.ts`. While a value is
`null`, the site shows a "call us" message instead of made-up data:

| What | Field | Effect when filled |
|---|---|---|
| Prices | `pricing` | `/pricing` renders the plan cards |
| Opening hours | `openingHours` | Footer, contact page and JSON-LD |
| Class schedule | `schedule` | Shown on each class card on `/classes` |
| Email | `email` | Footer, contact page and JSON-LD |
| Coaches | `coaches` (+ lower `coachPlaceholderSlots`) | `/about` coach grid |
| Coach / fighter photos | `photo` (path under `/public`) | Replaces the silhouette |
| Gallery photos | `gallery[].src` (e.g. `/gallery/01.jpg`) | Home 3D ring + lightbox |
| Custom domain | `url` | Canonical URLs, Open Graph, sitemap, JSON-LD |

## Internationalization

Language state lives in `lib/i18n/context.tsx` (`LanguageProvider` / `useLanguage()`), persisted to `localStorage` under `apex-lang`. UI wording is in `lib/i18n/translations.ts` (one typed `Dictionary`); gym facts are `{ en, ka }` values in `lib/site-config.ts`.

Anton and Oswald (the display/condensed fonts) don't include Georgian glyphs, so Georgian text automatically switches to Noto Sans Georgian via a `:lang(ka)` rule in `app/globals.css` — see the comment there if you change fonts.

## Design system notes

- Brand colors, fonts, and the angular/diagonal clip-path utilities (`.btn-angular`, `.clip-card`, `.clip-diagonal-*`, `.slash-accent`, `.bg-grain`) are all defined in `app/globals.css`. There's no `tailwind.config.js` — Tailwind v4 reads the `@theme` block directly.
- `components/ui/AngularButton.tsx` is the one button component used everywhere; it renders a `<Link>` when given `href`, otherwise a `<button>`.

## Known limitations

- `components/icons/InstagramIcon.tsx` is a small hand-written SVG, not from lucide-react — the installed lucide-react version no longer ships brand/social icons.
- No automated tests.
