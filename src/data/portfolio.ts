import type { JourneyItem, SkillItem, SocialLink } from "../types/portfolio";

// TODO: Replace the two placeholders below with your actual Google Drive CV URL and WhatsApp number (digits only with country code, e.g. 6281234567890).
export const PROFILE = {
  name: "Muhammad Rifqi Maulana",
  shortName: "Rifqi",
  role: "Full Stack Developer",
  availability: "Open to Full Stack & Backend Opportunities",
  location: "Makassar, Indonesia · Remote & Relocation Ready",
  email: "rfqimaulana888@gmail.com",
  whatsappNumber: "6282190657358",
  whatsappUrl:
    "https://wa.me/6282190657358?text=Hi%20Rifqi%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.",
  cvUrl: "https://drive.google.com/file/d/1hu5pAn7gw4QLez8UwObciVL3JU5KFNbS/view",
  heroHeadlineTop: "Hi, I'm Rifqi.",
  heroHeadlineAccent: "Full Stack Developer",
  heroHeadlineSuffix: "building reliable web systems.",
  heroSummary:
    "I turn complex operational workflows—field reporting, multi-outlet orders, and real-time bookings—into clean, type-safe applications with TypeScript, Next.js, Express.js, and PostgreSQL.",
  proofStats: [
    { value: "3", label: "Production-Style Apps" },
    { value: "129+", label: "REST API Endpoints" },
    { value: "126", label: "Automated Test Suites" },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: "TypeScript",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "End-to-end strict typing across API contracts, services, and UI",
  },
  {
    name: "Next.js 16",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "App Router, role-isolated route groups, and image optimization",
  },
  {
    name: "React 19",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Reusable modular components, hooks, and React Compiler readiness",
  },
  {
    name: "TanStack Query",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Server-state caching, optimistic UX, and baseline-aware polling",
  },
  {
    name: "Tailwind CSS v4",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Responsive, token-driven minimalist interfaces",
  },
  {
    name: "shadcn/ui & Mantine",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Accessible data tables, modals, forms, and dashboard components",
  },
  {
    name: "Zustand",
    category: "Frontend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Lightweight auth session guards and per-user draft isolation",
  },
  {
    name: "Node.js & Express 5",
    category: "Backend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Strict 4-layer architecture (Route → Controller → Service → Repo)",
  },
  {
    name: "REST API Design",
    category: "Backend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Consistent contracts, centralized error handling, and RBAC rules",
  },
  {
    name: "Zod",
    category: "Backend",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Runtime schema validation for request payloads and client forms",
  },
  {
    name: "PostgreSQL",
    category: "Database & Auth",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Relational modeling, Decimal pricing, row-locking & aggregations",
  },
  {
    name: "Prisma ORM",
    category: "Database & Auth",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Migrations, atomic $transaction flows, and complex reporting queries",
  },
  {
    name: "JWT, CSRF & RBAC",
    category: "Database & Auth",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "HttpOnly cookies, single-flight refresh rotation, DB session checks",
  },
  {
    name: "Vitest",
    category: "Tools & Cloud",
    usedIn: ["archistudio"],
    detail: "Automated unit and integration suites for critical business rules",
  },
  {
    name: "Google Drive & Sharp",
    category: "Tools & Cloud",
    usedIn: ["archistudio"],
    detail: "Resumable private file pipelines, HEIC/JPEG processing & worker PDFs",
  },
  {
    name: "Cloudinary & Midtrans",
    category: "Tools & Cloud",
    usedIn: ["popo-laundry", "arena-hub"],
    detail: "Payment gateway integration, proof uploads, and media lifecycle",
  },
  {
    name: "Leaflet & Recharts",
    category: "Tools & Cloud",
    usedIn: ["popo-laundry", "arena-hub"],
    detail: "Interactive outlet maps, geocoding, and period-over-period charts",
  },
  {
    name: "Git & Vercel",
    category: "Tools & Cloud",
    usedIn: ["archistudio", "popo-laundry", "arena-hub"],
    detail: "Feature-branch collaboration, PR workflows, and serverless deploys",
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    id: "archistudio-freelance",
    title: "ArchiStudio",
    role: "Fullstack Developer (Freelance)",
    period: "Nov 2026 – Dec 2026",
    type: "Freelance",
    initials: "AS",
    accentClass: "bg-indigo-600 text-white",
    highlights: [
      "Built an internal construction management & field reporting platform serving Owner, Admin, Supervisor, and Site Manager roles.",
      "Architected 129 REST API endpoints, 31 PostgreSQL models, HttpOnly JWT + CSRF security, and Google Drive/Sharp/pdfmake pipelines.",
      "Maintained reliability through 71 backend and 55 frontend automated test suites, strict TypeScript, and architectural boundary linting.",
    ],
  },
  {
    id: "purwadhika",
    title: "Purwadhika Digital Technology School",
    role: "Job Connector Full Stack Web Developer Program",
    period: "2026 – Present",
    type: "Bootcamp",
    imageUrl: "/purwadhika.png",
    initials: "PW",
    accentClass: "bg-slate-900 text-white",
    highlights: [
      "Shipped full-stack team applications using Next.js, TypeScript, Express.js, Prisma ORM, and PostgreSQL.",
      "Designed RESTful APIs, authentication/authorization flows, atomic database transactions, and role-based dashboards.",
      "Practiced collaborative Git workflows, code reviews, deployment automation, and end-to-end feature ownership.",
    ],
  },
  {
    id: "esa-unggul",
    title: "Esa Unggul University",
    role: "Bachelor's Student in Information Technology",
    period: "2025 – Present",
    type: "Education",
    imageUrl: "/esa-unggul.png",
    initials: "EU",
    accentClass: "bg-sky-600 text-white",
    highlights: [
      "Focusing on software engineering, database systems, web architecture, and modern application workflows.",
      "Applying academic fundamentals directly to real freelance and collaborative production-grade web projects.",
    ],
  },
  {
    id: "makassar-coding",
    title: "Makassar Coding",
    role: "Full Stack Development Bootcamp",
    period: "2021",
    type: "Bootcamp",
    imageUrl: "/mks-coding.jpeg",
    initials: "MC",
    accentClass: "bg-emerald-600 text-white",
    highlights: [
      "Built programming fundamentals with Python, Flask web applications, and Firebase cloud databases.",
      "Completed hands-on collaborative projects that sparked my focus on full-stack web engineering.",
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    title: "GitHub",
    handle: "@iqoypresto",
    description: "Inspect my code, architecture & commit history",
    href: "https://github.com/iqoypresto",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    handle: "Muhammad Rifqi Maulana",
    description: "Let's connect professionally for roles & collaboration",
    href: "https://www.linkedin.com/in/muhammad-rifqi-maulana-827244248",
  },
  {
    id: "instagram",
    title: "Instagram",
    handle: "@iqoy._",
    description: "See snapshots of my journey and daily life",
    href: "https://www.instagram.com/iqoy._",
  },
];
