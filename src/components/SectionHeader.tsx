interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered ? "items-center text-center max-w-2xl mx-auto" : "items-start text-left max-w-2xl"
      }`}
    >
      <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-indigo-600">
        <span className="text-slate-400">{index}</span>
        <span className="h-px w-5 bg-indigo-300" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      {description && (
        <p className="text-base text-slate-600 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
