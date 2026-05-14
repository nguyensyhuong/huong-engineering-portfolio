type ExpertiseCardProps = {
  title: string;
  description: string;
  metric: string;
};

export function ExpertiseCard({ title, description, metric }: ExpertiseCardProps) {
  return (
    <article className="rounded-[24px] border border-white/8 bg-white/[0.03] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.2)]">
      <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">{metric}</p>
      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">{title}</h3>
      <p className="mt-4 text-base leading-7 text-white/68 sm:text-[1.05rem]">{description}</p>
    </article>
  );
}
