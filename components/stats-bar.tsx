type Stat = {
  value: string;
  label: string;
};

type StatsBarProps = {
  stats: Stat[];
};

export default function StatsBar({ stats }: StatsBarProps) {
  return (
    <section className="border-y border-stone-800 bg-stone-900">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-bold text-amber-500 md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-stone-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
