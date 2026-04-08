type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  rightLabel?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  rightLabel
}: SectionHeadingProps) {
  return (
    <div className="grid gap-5 border-b border-white/10 pb-8 md:grid-cols-[1fr_auto] md:items-end">
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl leading-none text-ivory sm:text-5xl lg:text-[3.8rem]">
          {title}
        </h2>
      </div>
      <div className="max-w-md text-sm leading-7 text-mist md:text-right">
        {rightLabel ? (
          <p className="mb-3 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.28em] text-champagne/90">
            {rightLabel}
          </p>
        ) : null}
        <p>{description}</p>
      </div>
    </div>
  );
}
