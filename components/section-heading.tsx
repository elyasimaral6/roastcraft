type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-8 text-stone-400 ${
            centered ? "mx-auto text-center" : "ml-0 text-left"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
