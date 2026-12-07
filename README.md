# Laxmipriya Kar — Full-Stack AI/ML Portfolio

Awwwards-style editorial and creative-coding portfolio alternating between warm alabaster light sections and pitch-black dark sections, powered by **React + TypeScript + Vite + GSAP (ScrollTrigger) + Three.js + Lenis** on the frontend and **Node.js + Express + Zod** on the backend.

## Architecture

- `frontend/` — React 19 + TypeScript + Vite SPA (runs on `http://localhost:8080`, proxies `/api` to `http://localhost:4000`)
  - **Preloader (`LAXMI.`)**: Glowing wordmark + curtain wipe into the hero
  - **Hero (`EXPLORE MY PORTFOLIO`)**: Warm off-white canvas, backlit monochrome silhouette, corner metadata
  - **Scroll Portal (`ABOUT ME`)**: Procedural Starry Night & gothic spires canvas framing an expanding dark portal card with diagonal spotlight silhouette, `DISCIPLINE & CRAFT` copy, and `CONTACT ME` / `SERVICES` CTAs
  - **Experience Timeline (`WHERE I'VE BEEN`)**: Scroll-pinned horizontal timeline with ghosted background watermarks and `ALL` / `LEARNING` / `FREELANCE` filter pills
  - **3D Curved Carousel (`LANDING PAGES`)**: Three.js custom GLSL vertex curvature shader with drag, arrow controls, and case-study inspection
  - **Selected Works (`WORKS '26`)**: 6-card hexagonal ring morphing on scroll into a 3D tilted card stack with top-right vertical index list
  - **Contact & Footer (`LET'S TALK`)**: Kinetic closing band, social pills, bright-white `CONTACT ME` CTA, and live backend view counter
- `backend/` — Express + TypeScript REST API (`http://localhost:4000`)
  - `GET /api/health` — API health check
  - `GET /api/portfolio` — Serves all portfolio content from `backend/data/portfolio.json`
  - `PUT /api/portfolio` — Updates `backend/data/portfolio.json` (protects with `X-Admin-Token` when `ADMIN_TOKEN` env var is set)
  - `GET /api/services` — Returns service packages
  - `POST /api/contact` — Validates & saves contact inquiries to `backend/data/inquiries.json` (with honeypot & rate limiting)
  - `GET /api/inquiries` — Lists submitted inquiries
  - `GET /api/views` & `POST /api/views` — Tracks portfolio & case-study visits in `backend/data/analytics.json`

## Quick Start

```bash
# Run both backend (port 4000) and frontend (port 8080) concurrently
npm run dev
```

Or build both for production and serve everything from Express:

```bash
npm run build
npm run start
```

## Customizing Your Content

Edit [`backend/data/portfolio.json`](backend/data/portfolio.json) (and optionally [`frontend/src/data/fallbackPortfolio.ts`](frontend/src/data/fallbackPortfolio.ts) for offline fallback) to update your name, role, bio, portrait image URL (`hero.portraitUrl`), timeline milestones, landing pages, works, services, and social links.
