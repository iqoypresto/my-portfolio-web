import type { ProjectItem } from "../types/portfolio";
import ArchistudioPreview from "./ArchistudioPreview";

interface ProjectModalContentProps {
  project: ProjectItem;
}

export default function ProjectModalContent({
  project,
}: ProjectModalContentProps) {
  return (
    <div className="overflow-y-auto px-6 py-6 space-y-7">
      {project.isPrivate ? (
        <ArchistudioPreview instanceId="modal" />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            className="w-full max-h-80 object-cover object-top"
          />
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <p className="font-mono text-lg font-bold text-slate-900">
              {metric.value}
            </p>
            <p className="text-xs text-slate-500">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            The Problem
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {project.problem}
          </p>
        </div>
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
            My Role & Scope
          </h4>
          <p className="mt-2 text-sm font-semibold text-slate-900">
            {project.role}
          </p>
          <p className="mt-1 text-sm text-slate-600">{project.collaboration}</p>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
          Key Engineering Highlights
        </h4>
        <div className="mt-3 space-y-3">
          {project.highlights.map((item, idx) => (
            <div
              key={item.title}
              className="flex gap-3.5 rounded-xl border border-slate-200/80 p-4"
            >
              <span className="pt-0.5 font-mono text-xs font-semibold text-indigo-600">
                0{idx + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
          Tech Stack Breakdown
        </h4>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {project.stackGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5"
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
                {group.label}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-slate-700">
                {group.items.map((tech) => (
                  <li key={tech}>• {tech}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {project.galleryImage && (
        <figure className="flex flex-col items-center gap-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row">
          <img
            src={project.galleryImage.src}
            alt={project.galleryImage.caption}
            className="h-28 w-24 shrink-0 rounded-lg object-cover object-top"
          />
          <figcaption className="text-sm text-slate-600">
            <span className="block font-semibold text-slate-900">
              Behind the Project
            </span>
            {project.galleryImage.caption} — adding a personal touch to the
            brand we engineered.
          </figcaption>
        </figure>
      )}

      {project.note && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
          {project.note}
        </p>
      )}
    </div>
  );
}
