import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  HiMiniArrowTopRightOnSquare,
  HiOutlineBookOpen,
  HiOutlineLockClosed,
} from "react-icons/hi2";
import type { ProjectItem } from "../types/portfolio";
import ArchistudioPreview from "./ArchistudioPreview";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group grid overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-indigo-200 hover:shadow-[0_18px_45px_-20px_rgba(15,23,42,0.16)] lg:grid-cols-12"
    >
      <div className="relative bg-slate-100/80 p-5 sm:p-7 lg:col-span-5 flex items-center">
        {project.isPrivate ? (
          <ArchistudioPreview />
        ) : (
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open case study for ${project.title}`}
            className="block w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-transform duration-500 group-hover:scale-[1.02]"
          >
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </button>
        )}
      </div>

      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-medium text-indigo-600">
                {project.index}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {project.collaboration}
              </span>
              {project.isFeatured && (
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  Flagship
                </span>
              )}
            </div>
            <span className="font-mono text-xs text-slate-500">
              {project.period}
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-indigo-600">
              {project.role}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
            {project.summary}
          </p>

          <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-sm sm:text-base font-semibold text-slate-900">
                  {metric.value}
                </p>
                <p className="text-[11px] leading-snug text-slate-500">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.topStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            <HiOutlineBookOpen className="h-4 w-4" aria-hidden="true" />
            Read Case Study
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
            >
              Live Demo
              <HiMiniArrowTopRightOnSquare className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {project.repos?.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              {repo.label.replace(" Repo", "")}
            </a>
          ))}

          {project.isPrivate && (
            <span className="inline-flex items-center gap-1.5 px-2 text-xs text-slate-500">
              <HiOutlineLockClosed className="h-3.5 w-3.5" aria-hidden="true" />
              Confidential Client Repo
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
