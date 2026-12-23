import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Reveal from "../../../components/Reveal";
import SectionHeader from "../../../components/SectionHeader";
import { SKILLS } from "../../../data/portfolio";
import { PROJECTS } from "../../../data/projects";
import type { SkillCategory, SkillItem } from "../../../types/portfolio";

const CATEGORIES: SkillCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Database & Auth",
  "Tools & Cloud",
];

const PROJECT_NAME_MAP = Object.fromEntries(
  PROJECTS.map((project) => [project.id, project.title]),
);

export default function SkillsSection() {
  const [category, setCategory] = useState<SkillCategory>("All");
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(SKILLS[0]);

  const filtered =
    category === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === category);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-slate-200/70 bg-[#fafafa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Skills & Stack"
            title="Tools I actually ship with."
            description="Grouped by layer — click or hover any technology to see how and where it was used in real projects."
          />
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((tab) => {
            const isActive = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`relative rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "border-indigo-200 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-indigo-50"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const isSelected = activeSkill?.name === skill.name;
              return (
                <motion.button
                  layout
                  key={skill.name}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onFocus={() => setActiveSkill(skill)}
                  onClick={() => setActiveSkill(skill)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-indigo-300 bg-white shadow-[0_10px_28px_-16px_rgba(79,70,229,0.28)]"
                      : "border-slate-200/80 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {skill.category}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {skill.detail}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {skill.usedIn.map((projectId) => (
                      <span
                        key={projectId}
                        className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-medium text-indigo-700"
                      >
                        {PROJECT_NAME_MAP[projectId]}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeSkill && (
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 px-5 py-3.5 text-sm"
            >
              <span className="text-slate-700">
                <strong className="font-semibold text-indigo-900">
                  {activeSkill.name}:
                </strong>{" "}
                {activeSkill.detail}
              </span>
              <span className="font-mono text-xs text-indigo-700">
                Used in{" "}
                {activeSkill.usedIn
                  .map((id) => PROJECT_NAME_MAP[id])
                  .join(" · ")}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
