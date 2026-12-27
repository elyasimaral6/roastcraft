type CafeCardProps = {
  category: string;
  name: string;
  address: string;
  city: string;
  features: string[];
  hours: string;
};

export default function CafeCard({
  category,
  name,
  address,
  city,
  features,
  hours,
}: CafeCardProps) {
  return (
    <article className="rounded-xl border border-stone-800 bg-stone-900/80 p-5">
      <p className="text-[10px] font-bold tracking-widest text-amber-500">
        {category}
      </p>

      <h3 className="mt-3 text-base font-bold text-white">{name}</h3>

      <p className="mt-3 text-xs leading-5 text-stone-300">
        {address}
        <br />
        {city}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {features.map((feature) => (
          <span
            key={feature}
            className="rounded-md bg-stone-800 px-2 py-1 text-[10px] text-stone-300"
          >
            {feature}
          </span>
        ))}
      </div>

      <div className="mt-3 border-t border-stone-800 pt-3">
        <p className="text-[10px] text-stone-400">{hours}</p>
      </div>
    </article>
  );
}
