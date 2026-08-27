import ScrollReveal from './ScrollReveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  align = 'center',
  className = '',
}) {
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
        ? 'text-right items-end'
        : 'text-center items-center';

  return (
    <ScrollReveal className={`flex flex-col gap-3 mb-12 md:mb-16 ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="text-gold text-sm font-semibold uppercase tracking-[0.2em]">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2
          className={`font-heading text-4xl sm:text-5xl md:text-6xl uppercase leading-none tracking-wide ${
            light ? 'text-deep-black' : 'text-white'
          }`}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p className={`max-w-2xl text-base md:text-lg ${light ? 'text-charcoal/80' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
