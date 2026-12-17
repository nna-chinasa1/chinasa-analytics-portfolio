interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, description, align = 'center' }: Props) {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-goldmetal">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold text-brand-chocolate sm:text-4xl">{title}</h2>
      <div className={`mt-3 h-0.5 w-16 bg-brand-gold ${align === 'center' ? 'mx-auto' : ''}`} aria-hidden="true" />
      {description && <p className="mt-4 max-w-2xl text-brand-rich/90 leading-relaxed" style={{ marginInline: align === 'center' ? 'auto' : undefined }}>{description}</p>}
    </div>
  );
}
