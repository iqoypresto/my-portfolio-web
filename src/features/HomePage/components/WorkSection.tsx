import { motion } from "framer-motion";
import { useState } from "react";
import ProjectCard from "../../../components/ProjectCard";
import ProjectModal from "../../../components/ProjectModal";
import Reveal from "../../../components/Reveal";
import SectionHeader from "../../../components/SectionHeader";
import { PROJECTS } from "../../../data/projects";
import type { ProjectCategory, ProjectItem } from "../../../types/portfolio";

const FILTERS: ProjectCategory[] = ["All", "Freelance", "Team"];

export default function WorkSection() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-slate-200/70 bg-[#fafafa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Selected Work"
            title="Full-stack systems built for real workflows."
            description="Open any case study to inspect the problem, my role, architectural highlights, and exact tech stack."
          />
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`relative rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "border-indigo-200 text-indigo-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-indigo-50"
                  />
                )}
                {tab === "All" ? `All (${PROJECTS.length})` : tab}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-8">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
