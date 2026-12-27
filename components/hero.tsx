import Image from "next/image";

type HeroProps = {
  title: string;
  subtitle: string;
  image: string;
  label?: string;
};

export default function Hero({
  title,
  subtitle,
  image,
  label = "SPECIALTY COFFEE",
}: HeroProps) {
  return (
    <section className="relative flex min-h-[520px] items-center overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/75 to-stone-950/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <p className="mb-5 inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-bold tracking-widest text-amber-400">
          {label}
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-stone-300 md:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
