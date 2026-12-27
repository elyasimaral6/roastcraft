type FeatureCardProps = {
  number?: string;
  icon?: string;
  title: string;
  description: string;
  meta?: string;
};

export default function FeatureCard({
  number,
  icon,
  title,
  description,
  meta,
}: FeatureCardProps) {
  return (
    <article className="rounded-xl border border-stone-800 bg-stone-900/80 p-6">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-sm font-bold text-amber-400">
        {icon ?? number}
      </span>

      <h3 className="mt-5 text-base font-bold text-white">{title}</h3>

      <p className="mt-2 text-xs leading-5 text-stone-400">{description}</p>

      {meta && (
        <p className="mt-3 text-[10px] font-bold text-amber-500">{meta}</p>
      )}
    </article>
  );
}
