import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { HiOutlineCheck, HiOutlineClipboardDocument } from "react-icons/hi2";
import { MdOutlineEmail } from "react-icons/md";
import { RxArrowTopRight } from "react-icons/rx";
import { PROFILE } from "../data/portfolio";

export default function EmailCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <MdOutlineEmail className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-600">
            Email · Replies within 24h
          </p>
          <p className="truncate text-base sm:text-lg font-semibold text-slate-900">
            {PROFILE.email}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className={`inline-flex min-w-[116px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition-all ${
            copied
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-1.5"
              >
                <HiOutlineCheck className="h-4 w-4" aria-hidden="true" />
                Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-1.5"
              >
                <HiOutlineClipboardDocument className="h-4 w-4" aria-hidden="true" />
                Copy
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <a
          href={`mailto:${PROFILE.email}?subject=Opportunity%20Discussion`}
          aria-label="Send email to Muhammad Rifqi Maulana"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white transition-colors hover:bg-indigo-600"
        >
          <RxArrowTopRight className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
