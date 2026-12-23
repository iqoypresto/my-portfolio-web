import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { HiOutlineLockClosed, HiOutlineShieldCheck } from "react-icons/hi2";

const ROLES = [
  {
    id: "office",
    label: "Owner / Admin",
    modules: [
      "Contract payment tracking (non-destructive)",
      "Financial exports (CSV / XLSX)",
      "RBAC & instant session revocation",
    ],
  },
  {
    id: "field",
    label: "Supervisor / Site",
    modules: [
      "Multi-step sequential field reporting",
      "Per-user draft isolation & WIB deadlines",
      "Resumable Drive uploads w/ byte progress",
    ],
  },
];

interface ArchistudioPreviewProps {
  instanceId?: string;
}

export default function ArchistudioPreview({
  instanceId = "card",
}: ArchistudioPreviewProps) {
  const [role, setRole] = useState<"office" | "field">("office");
  const current = ROLES.find((item) => item.id === role) ?? ROLES[0];

  return (
    <div
      className="relative flex h-full min-h-[280px] w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-950 p-5 text-slate-100"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 15%, #6366f1 0%, transparent 48%), radial-gradient(circle at 85% 90%, #0ea5e9 0%, transparent 45%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          ARCHISTUDIO · INTERNAL
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-200">
          <HiOutlineLockClosed className="h-3 w-3" aria-hidden="true" />
          NDA / Private
        </span>
      </div>

      <div className="relative z-10 my-4 flex flex-col gap-3">
        <div className="inline-flex w-fit rounded-lg border border-white/10 bg-white/5 p-1">
          {ROLES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRole(item.id as "office" | "field")}
              className={`relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                role === item.id ? "text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              {role === item.id && (
                <motion.span
                  layoutId={`archistudio-role-pill-${instanceId}`}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-md bg-white"
                />
              )}
              {item.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-1.5 text-xs text-slate-200"
          >
            {current.modules.map((mod) => (
              <li
                key={mod}
                className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2"
              >
                <HiOutlineShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-300"
                  aria-hidden="true"
                />
                <span>{mod}</span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-mono">
        <div>
          <p className="text-sm font-semibold text-white">129</p>
          <p className="text-[10px] text-slate-400">API Endpoints</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">31</p>
          <p className="text-[10px] text-slate-400">DB Models</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">126</p>
          <p className="text-[10px] text-slate-400">Test Suites</p>
        </div>
      </div>
    </div>
  );
}
