# Muhammad Rifqi Maulana — Portfolio Website

A minimalist, interactive developer portfolio showcasing full-stack projects, technical architecture highlights, and contact options.

## Featured Projects

1. **ArchiStudio** — Construction project management & field reporting platform (Freelance, private internal system). Express 5, TypeScript, Prisma 6, PostgreSQL, Next.js 16, Google Drive API v3, Sharp, pdfmake, and 126 automated test suites.
2. **Popo Laundry** — Multi-outlet laundry operations & back-office platform (Team project — owned Super Admin & Outlet Admin surfaces across backend and frontend).
3. **Arena Hub** — Padel court booking & venue management platform with dynamic slot availability, anti double-booking transactions, and payment proof verification.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans` + `JetBrains Mono`)
- **Motion & Interaction:** Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Icons:** `react-icons`

## Local Development

```bash
npm install
npm run dev
```

## Build & Quality Check

```bash
npm run lint
npm run build
```

## Updating Content

All portfolio copy, CV link, WhatsApp contact, skills, journey items, and case studies live in:

- `src/data/portfolio.ts` (profile, CV URL, WhatsApp, skills, journey, socials)
- `src/data/projects.ts` (project case studies, metrics, repos, live URLs)
