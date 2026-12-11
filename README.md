# Atelier Rail — 3D Animated Product Rail Gallery

An interactive Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui storefront featuring a 3D animated clothing rail hero section (`ClothingRailHero`).

## Features

- **1D Clothing Rail Physics:** Drag hangers along the brushed steel rail with neighbor-push spacing, inertia, and velocity-coupled pendulum swing.
- **3D Perspective Turning & Shading:** Pieces smoothly rotate from side profile to front view on hover, rail-brushing, focus, or autoplay with Lambertian brightness shading.
- **Photo & Vector Modes:** Supports transparent front/back/side garment cutouts (`RailGarment`) or built-in procedural SVG silhouettes (`tee`, `knit`, `hoodie`, `shirt`, `jacket`, `coat`) with wooden or matte hangers.
- **Accessible 3D Detail Modal:** Clicking or pressing `Enter` lifts a garment into a portal modal with front/back 3D flip, pointer tilt, keyboard navigation, and focus trapping.
- **Light & Dark Theme:** Styled with shadcn/ui theme tokens in `app/globals.css`.

## Project Structure

- `components/ui/product-rail-gallery.tsx` — `ClothingRailHero` interactive 3D rail component and `RailGarment` types
- `components/clothing-rail-showcase.tsx` — Storefront demo with Photo Rack / Vector Garments switcher, hanger selector, autoplay toggle, theme toggle, and lookbook grid
- `components/ui/button.tsx` & `lib/utils.ts` — shadcn/ui button primitive and `cn` utility
- `app/page.tsx` & `app/layout.tsx` — App Router entry page and root layout
- `app/globals.css` — Tailwind CSS v4 & shadcn theme variables

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create an optimized production build
- `npm run lint` — Run ESLint checks
