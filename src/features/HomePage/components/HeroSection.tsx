import { motion } from "framer-motion";
import { HiOutlineArrowDown, HiOutlineArrowDownTray, HiOutlineMapPin } from "react-icons/hi2";
import { PROFILE } from "@/data/portfolio";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-200/70 bg-[#fafafa]">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid mask-radial-fade opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-200/35 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:min-h-[84vh] lg:grid-cols-12 lg:gap-10">
        <motion.div variants={stagger} initial="hidden" animate="show" className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-7">
          <motion.div
            variants={item}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-800"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            {PROFILE.availability}
          </motion.div>

          <motion.h1 variants={item} className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[56px]">
            {PROFILE.heroHeadlineTop}
            <br />
            <span className="text-indigo-600">{PROFILE.heroHeadlineAccent}</span> {PROFILE.heroHeadlineSuffix}
          </motion.h1>

          <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {PROFILE.heroSummary}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-md"
            >
              View Projects
              <HiOutlineArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700"
            >
              <HiOutlineArrowDownTray className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <a
              href="#contact"
              className="px-3 py-3 text-sm font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-indigo-600 hover:decoration-indigo-500"
            >
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-2 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200/90 pt-6">
            {PROFILE.proofStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="mt-0.5 text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
            <div className="absolute -inset-3 rounded-[2rem] border border-dashed border-indigo-200/90" aria-hidden="true" />
            <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.22)]">
              <img src="/P1515764.jpg" alt="Portrait of Muhammad Rifqi Maulana, Full Stack Developer" className="h-full w-full rounded-[1.35rem] object-cover object-top" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="absolute -bottom-4 left-3 right-3 mx-auto flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-medium text-slate-700 shadow-lg backdrop-blur-sm"
            >
              <HiOutlineMapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              {PROFILE.location}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
