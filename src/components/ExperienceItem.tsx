type ExperienceItemProps = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
};

export function ExperienceItem({ role, company, period, summary, highlights }: ExperienceItemProps) {
  return (
    <div className="grid gap-4 border-t border-white/8 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[260px_1fr] sm:gap-8">
      <div>
        <p className="text-lg font-semibold tracking-[-0.03em] text-white">{role}</p>
        <p className="mt-1 text-sm uppercase tracking-[0.26em] text-white/45">{company}</p>
      </div>
      <div className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.26em] text-white/40">{period}</p>
        <p className="max-w-3xl text-base leading-7 text-white/70 sm:text-[1.05rem]">{summary}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/8 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/60"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
