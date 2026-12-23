import type { IconType } from "react-icons";
import { RxArrowTopRight } from "react-icons/rx";

interface SocialMediaCardProps {
  title: string;
  handle: string;
  text: string;
  href: string;
  icon: IconType;
}

export default function SocialMediaCard({
  title,
  handle,
  text,
  href,
  icon: Icon,
}: SocialMediaCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-[0_14px_30px_-18px_rgba(79,70,229,0.3)]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition-colors group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-semibold text-slate-900">{title}</p>
          <p className="font-mono text-xs text-indigo-600">{handle}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
        </div>
      </div>

      <RxArrowTopRight
        className="h-5 w-5 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600"
        aria-hidden="true"
      />
    </a>
  );
}
