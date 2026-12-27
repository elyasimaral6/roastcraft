type QuoteBannerProps = {
  quote: string;
  author: string;
};

export default function QuoteBanner({ quote, author }: QuoteBannerProps) {
  return (
    <section className="border-y border-stone-800 bg-stone-900 px-6 py-20 text-center">
      <div className="mx-auto max-w-4xl">
        <span className="text-5xl text-amber-500">“</span>

        <blockquote className="mt-4 text-2xl font-medium leading-relaxed text-white md:text-3xl">
          {quote}
        </blockquote>

        <p className="mt-8 text-sm font-semibold tracking-widest text-amber-400">
          — {author}
        </p>
      </div>
    </section>
  );
}
