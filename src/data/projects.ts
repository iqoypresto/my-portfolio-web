import type { ProjectItem } from "../types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    id: "archistudio",
    index: "01",
    title: "ArchiStudio",
    subtitle: "Construction Project Management & Field Reporting Platform",
    period: "Nov 2026 – Dec 2026",
    category: "Freelance",
    collaboration: "Freelance Client Project",
    role: "Fullstack Developer",
    isFeatured: true,
    isPrivate: true,
    imageAlt: "ArchiStudio role-based architecture and metrics preview",
    summary:
      "Multi-role internal web platform connecting office teams (Owner/Admin) and field teams (Supervisor/Site Manager) for project tracking, sequential field reporting, private file pipelines, and financial monitoring.",
    problem:
      "Field reporting, contract payments, and project documents were scattered across manual channels, creating backlog delays, inconsistent progress records, and limited access control between office and site teams.",
    metrics: [
      { label: "REST API Endpoints", value: "129" },
      { label: "PostgreSQL Models", value: "31" },
      { label: "Test Suites (BE / FE)", value: "71 / 55" },
    ],
    topStack: [
      "Next.js 16",
      "Express 5",
      "TypeScript",
      "Prisma 6",
      "PostgreSQL",
      "Vitest",
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: [
          "Next.js 16 (App Router)",
          "React 19",
          "TanStack Query",
          "Tailwind CSS v4",
          "shadcn/ui",
          "Zustand",
        ],
      },
      {
        label: "Backend & Data",
        items: [
          "Express 5",
          "TypeScript",
          "Prisma 6",
          "PostgreSQL",
          "Zod",
          "4-Layer Architecture",
        ],
      },
      {
        label: "Security, Media & QA",
        items: [
          "HttpOnly JWT + CSRF",
          "Refresh Token Rotation",
          "Google Drive API v3",
          "Sharp (HEIC/JPEG)",
          "pdfmake (Worker Threads)",
          "Vitest & Knip",
        ],
      },
    ],
    highlights: [
      {
        title: "Strict 4-Layer Backend & Per-Request Session Security",
        description:
          "Architected 129 REST endpoints and 31 PostgreSQL models with HttpOnly cookie JWT auth, CSRF protection, refresh token rotation, and per-request database session validation for instant revocation on deactivation.",
      },
      {
        title: "Resumable Drive Upload & Worker-Thread PDF Pipeline",
        description:
          "Engineered a private Google Drive API v3 resumable upload flow with byte-level progress tracking, server-side HEIC/JPEG normalization via sharp, DB row-locking, and worker-thread pdfmake generation with 7-day private caching.",
      },
      {
        title: "Centralized Business Rules & Automated Reliability",
        description:
          "Enforced RBAC, WIB deadline & sequential backlog rules, non-destructive contract payment tracking, and CSV/XLSX exports — verified by 71 backend and 55 frontend test suites, boundary linting, and knip audits.",
      },
    ],
    note: "Private internal client system — live URL and source repository are confidential. Visual shown is an architecture summary based on production specs.",
  },
  {
    id: "popo-laundry",
    index: "02",
    title: "Popo Laundry",
    subtitle: "Multi-Outlet Laundry Operations & Back-Office Platform",
    period: "2026",
    category: "Team",
    collaboration: "Team Project (kelompokfinalsehat)",
    role: "Full Stack Dev — Super Admin & Outlet Admin",
    imageSrc: "/project-popo-laundry.png",
    imageAlt: "Popo Laundry landing page and pickup-delivery platform screenshot",
    galleryImage: {
      src: "/about-picture.jpeg",
      caption: "Fun branding shoot for Popo Laundry",
    },
    summary:
      "End-to-end online laundry operations platform spanning customer ordering, pickup/delivery drivers, station workers, and branch back-office management. I owned the Super Admin & Outlet Admin surfaces across backend and frontend.",
    problem:
      "Multi-branch laundry operations need accurate pricing snapshots, driver-to-station handoffs, discrepancy approvals, and real-time per-outlet analytics without stale permission claims or manual reconciliation.",
    metrics: [
      { label: "Prisma Models / Enums", value: "19 / 15" },
      { label: "Back-Office Surfaces", value: "2 Roles" },
      { label: "Commits (BE / FE)", value: "49+ / 30+" },
    ],
    topStack: [
      "Next.js 16",
      "Express 5",
      "Prisma 6",
      "PostgreSQL",
      "Mantine UI v9",
      "TanStack Query",
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: [
          "Next.js 16 (App Router)",
          "React 19 (Compiler)",
          "TypeScript 5",
          "Mantine UI v9",
          "Tailwind CSS v4",
          "TanStack Query v5",
          "Zustand 5",
          "Recharts 3",
          "Leaflet / React-Leaflet",
        ],
      },
      {
        label: "Backend & Data",
        items: [
          "Node.js & Express 5",
          "TypeScript 6",
          "PostgreSQL (@prisma/adapter-pg)",
          "Prisma 6 (19 models)",
          "Zod 4",
          "JWT + bcrypt (HttpOnly)",
        ],
      },
      {
        label: "Integrations & Ops",
        items: [
          "Midtrans Snap",
          "OpenCage Geocoding",
          "Cloudinary & Multer",
          "Nodemailer & Handlebars",
          "Vercel Serverless & Cron",
          "Winston & Morgan",
        ],
      },
    ],
    highlights: [
      {
        title: "Atomic Multi-Entity Transactions & Bypass Re-Auth",
        description:
          "Executed receiveOrder and createOrder inside prisma.$transaction using Prisma.Decimal with immutable price/shipping snapshots, auto-queued worker tasks, and bcrypt password re-verification on item-discrepancy bypass approvals with full audit trail.",
      },
      {
        title: "Real-Time DB-Backed Outlet Scoping & Single-Flight Refresh",
        description:
          "Omitted outletId from internal JWTs so back-office services always read currentOutletId from PostgreSQL — branch transfers apply immediately. Paired with an Axios single-flight refreshPromise to eliminate parallel token-refresh races.",
      },
      {
        title: "WIB-Bucketed Analytics, Geolocation & Baseline Polling",
        description:
          "Built period-over-period revenue/order/AOV reports adjusted from UTC to WIB (+7h), interactive outlet coordinate pickers (Leaflet + OpenCage), and 15-second baseline-aware notification polling without first-load toast spam.",
      },
    ],
    liveUrl: "https://laundryapp-ui.vercel.app/",
    repos: [
      {
        label: "Backend Repo",
        url: "https://github.com/kelompokfinalsehat/Laundry-Backend",
      },
      {
        label: "Frontend Repo",
        url: "https://github.com/kelompokfinalsehat/Laundry-Frontend",
      },
    ],
  },
  {
    id: "arena-hub",
    index: "03",
    title: "Arena Hub",
    subtitle: "Padel Court Booking & Venue Management Platform",
    period: "2026",
    category: "Team",
    collaboration: "Collaborative Full-Stack Build",
    role: "Full Stack Developer",
    imageSrc: "/project-arena-hub.png",
    imageAlt: "Arena Hub padel court booking platform screenshot",
    summary:
      "Full-stack sports court booking web app enabling players to browse venues, check hourly availability, and submit payment proofs, while venue admins manage courts, verify bookings, and track revenue analytics.",
    problem:
      "Manual court scheduling leads to double-bookings, unverified transfer slips, and expired unpaid slots that block prime playing hours for paying customers.",
    metrics: [
      { label: "Prisma Models / Enums", value: "8 / 5" },
      { label: "App Router Groups", value: "4 Roles" },
      { label: "Dashboard Queries", value: "7 Parallel" },
    ],
    topStack: [
      "Next.js 16",
      "Express 5",
      "shadcn/ui",
      "Prisma 6",
      "PostgreSQL",
      "Cloudinary",
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: [
          "Next.js 16 (App Router)",
          "React 19",
          "TypeScript 5",
          "Tailwind CSS v4",
          "shadcn/ui",
          "TanStack Query v5",
          "Zustand 5",
          "React Hook Form + Zod 4",
          "Recharts 3",
        ],
      },
      {
        label: "Backend & Data",
        items: [
          "Node.js & Express 5",
          "TypeScript 6",
          "PostgreSQL (@prisma/adapter-pg)",
          "Prisma 6 (8 models)",
          "Zod 4",
          "JWT + bcrypt + Helmet",
        ],
      },
      {
        label: "Integrations & Jobs",
        items: [
          "Cloudinary & Multer",
          "Nodemailer (Email Flows)",
          "node-cron Auto-Cleanup",
          "next/image Optimization",
          "Vercel Deployment",
        ],
      },
    ],
    highlights: [
      {
        title: "Dynamic Slot Availability & Anti Double-Booking",
        description:
          "Generated hourly court slots dynamically from OperatingHour schedules, detected interval overlaps against active bookings, and wrapped conflict validation + unique BK-YYYYMMDD-XXXX code generation inside prisma.$transaction.",
      },
      {
        title: "Payment Proof State Machine & Automated Cleanup",
        description:
          "Built the full PENDING_PAYMENT → WAITING_VERIFICATION → CONFIRMED/Rejected lifecycle with Cloudinary proof storage, old-file destruction on reject, 30-minute deadline resets, Nodemailer notifications, and cron-based expiration.",
      },
      {
        title: "Role-Isolated App Router & Organizer Analytics",
        description:
          "Separated (public), (auth), (user), and (admin) route groups guarded by Zustand + HttpOnly cookie session checks, backed by 7 parallel venue-scoped Prisma aggregations rendered with Recharts AreaChart.",
      },
    ],
    liveUrl: "https://arena-hub-fe-navy.vercel.app/",
    repos: [
      {
        label: "Backend Repo",
        url: "https://github.com/iqoypresto/arena-hub-be",
      },
      {
        label: "Frontend Repo",
        url: "https://github.com/iqoypresto/arena-hub-fe",
      },
    ],
    note: "My key contributions include email verification, venue & court management dashboards, booking information refactors, responsive navbar, and next/image migration alongside backend booking/API work.",
  },
];
