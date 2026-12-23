import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import {
  HiMiniArrowTopRightOnSquare,
  HiOutlineLockClosed,
} from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import type { ProjectItem } from "../types/portfolio";
import ProjectModalContent from "./ProjectModalContent";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-indigo-600">
                  Case Study {project.index} · {project.period}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <IoClose className="h-5 w-5" />
              </button>
            </div>

            <ProjectModalContent project={project} />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/80 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                  >
                    Visit Live Demo
                    <HiMiniArrowTopRightOnSquare className="h-4 w-4" />
                  </a>
                )}
                {project.repos?.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                  >
                    <FaGithub className="h-4 w-4" />
                    {repo.label}
                  </a>
                ))}
                {project.isPrivate && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <HiOutlineLockClosed className="h-4 w-4" />
                    Internal client system — details available in interview
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
