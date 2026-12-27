import Image from "next/image";

type OriginCardProps = {
  roast: string;
  country: string;
  altitude: string;
  name: string;
  description: string;
  image: string;
  notes: string[];
  price: string;
  weight: string;
  points: string;
};

export default function OriginCard({
  roast,
  country,
  altitude,
  name,
  description,
  image,
  notes,
  price,
  weight,
  points,
}: OriginCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-stone-800 bg-stone-900">
      <div className="relative h-52">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />

        <span className="absolute left-4 top-4 rounded-full border border-amber-500/30 bg-stone-950/90 px-3 py-1 text-[10px] font-bold text-amber-400">
          {roast}
        </span>
      </div>

      <div className="p-5">
        <p className="text-[10px] font-bold tracking-widest text-amber-500">
          {country} · {altitude}
        </p>

        <h3 className="mt-3 text-lg font-bold text-white">{name}</h3>

        <p className="mt-3 text-xs leading-6 text-stone-400">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {notes.map((note) => (
            <span
              key={note}
              className="rounded-full border border-stone-700 bg-stone-800 px-3 py-1 text-[10px] text-stone-300"
            >
              {note}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-stone-800 pt-4">
          <div>
            <p className="text-base font-bold text-white">{price}</p>
            <p className="mt-1 text-[10px] text-stone-500">{weight}</p>
          </div>

          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400">
            {points}
          </span>
        </div>
      </div>
    </article>
  );
}
