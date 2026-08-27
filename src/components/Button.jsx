import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const variants = {
  primary:
    'bg-gold text-deep-black hover:bg-gold-bright border border-gold hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(217,165,43,0.25)]',
  secondary:
    'bg-transparent text-white border border-white/40 hover:border-gold hover:text-gold hover:-translate-y-0.5',
  dark:
    'bg-deep-black text-white border border-deep-black hover:bg-charcoal hover:-translate-y-0.5',
  outlineGold:
    'bg-transparent text-gold border border-gold/60 hover:bg-gold/10 hover:border-gold hover:-translate-y-0.5',
};

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  className = '',
  showArrow = false,
  type = 'button',
  onClick,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black';

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
