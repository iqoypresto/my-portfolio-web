import Reveal from "../../../components/Reveal";
import SectionHeader from "../../../components/SectionHeader";

const FOCUS_AREAS = [
  "Full-Stack Web Engineering",
  "Next.js 16 & React 19",
  "Express 5 & REST API Design",
  "PostgreSQL & Prisma ORM",
  "HttpOnly Auth, CSRF & RBAC",
  "Atomic Transactions & Business Logic",
  "Private File & PDF Pipelines",
  "Automated Testing & Strict TS",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-slate-200/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Engineering clarity behind real-world operations."
          />
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 flex justify-center lg:justify-start">
            <figure className="relative w-full max-w-sm">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-indigo-100 bg-indigo-50/70"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
                <img
                  src="/about-picture.jpeg"
                  alt="Muhammad Rifqi Maulana wearing Popo Laundry project uniform"
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-xl object-cover object-top"
                />
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    Yes, I take my projects seriously.
                  </span>
                  <span className="font-mono text-[10px] text-indigo-600">
                    Popo Laundry shoot
                  </span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 text-[15px] sm:text-base leading-relaxed text-slate-600 lg:col-span-7">
            <p>
              I&apos;m <strong className="font-semibold text-slate-900">Muhammad Rifqi Maulana</strong>,
              a Full Stack Developer who enjoys translating messy operational workflows
              into clear, dependable software—from construction field reporting and
              multi-outlet laundry logistics to real-time sports court bookings.
            </p>
            <p>
              Most recently, I completed a freelance build for{" "}
              <strong className="font-semibold text-slate-900">ArchiStudio</strong>{" "}
              (129 REST endpoints, 31 PostgreSQL models, and 126 automated test suites),
              following collaborative full-stack builds on{" "}
              <strong className="font-semibold text-slate-900">Popo Laundry</strong>{" "}
              and{" "}
              <strong className="font-semibold text-slate-900">Arena Hub</strong>{" "}
              during my training at Purwadhika.
            </p>
            <p>
              Across both backend and frontend, I care deeply about strict TypeScript
              boundaries, secure session design, transactional integrity, and interfaces
              that stay calm and effortless to use.
            </p>

            <div className="pt-2">
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-3">
                Core Focus Areas
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FOCUS_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                      aria-hidden="true"
                    />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
