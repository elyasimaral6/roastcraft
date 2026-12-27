type ProcessStepProps = {
  number: string;
  category: string;
  title: string;
  description: string;
};

export default function ProcessStep({
  number,
  category,
  title,
  description,
}: ProcessStepProps) {
  return (
    <article className="grid grid-cols-[52px_1fr] gap-4 rounded-xl border border-stone-800 bg-stone-900 p-6 md:p-7">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-sm font-bold text-amber-400">
        {number}
      </span>

      <div>
        <p className="text-xs font-bold tracking-widest text-amber-500">
          {category}
        </p>

        <h3 className="mt-2 text-base font-bold text-white">{title}</h3>

        <p className="mt-2 text-sm leading-6 text-stone-400">{description}</p>
      </div>
    </article>
  );
}
