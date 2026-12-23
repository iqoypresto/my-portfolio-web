import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { HiChevronDown } from "react-icons/hi2";
import { LuCalendarDays } from "react-icons/lu";
import type { JourneyItem } from "../types/portfolio";

interface JourneyCardProps {
  item: JourneyItem;
  defaultExpanded?: boolean;
}

export default function JourneyCard({
  item,
  defaultExpanded = false,
}: JourneyCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-[0_14px_35px_-18px_rgba(15,23,42,0.14)]"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={`${item.title} logo`}
                loading="lazy"
                className="h-full w-full object-contain p-1"
              />
            ) : (
              <span
                className={`flex h-full w-full items-center justify-center font-mono text-sm font-bold ${item.accentClass}`}
              >
                {item.initials}
              </span>
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                {item.type}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-indigo-600">
              {item.role}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
              <LuCalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {item.period}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          {expanded ? "Hide details" : "View highlights"}
          <HiChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
              {item.highlights.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
