export default function SectionTitle({ eyebrow, title, subtitle, align = 'center', className = '' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <div className={`flex max-w-2xl flex-col gap-1.5 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle && <p className="text-base text-slate-600 sm:text-lg">{subtitle}</p>}
    </div>
  );
}
