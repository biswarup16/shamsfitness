import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from './Button';

export default function PricingCard({ plan, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-xl border p-6 md:p-8 transition-all duration-500 ${
        plan.popular
          ? 'border-gold bg-dark-card shadow-[0_0_40px_rgba(217,165,43,0.12)] scale-[1.02]'
          : 'border-white/10 bg-charcoal hover:border-gold/30'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-deep-black">
          Most Popular
        </span>
      )}
      <div className="mb-6">
        <h3 className="font-heading text-3xl uppercase tracking-wide text-white mb-2">
          {plan.name}
        </h3>
        <p className="text-sm text-muted">{plan.description}</p>
      </div>
      <div className="mb-8">
        <span className="font-heading text-5xl text-gold">₹{plan.price.toLocaleString('en-IN')}</span>
        <span className="text-muted text-sm ml-1">/{plan.period}</span>
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-white/90">
            <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        to="/contact"
        variant={plan.popular ? 'primary' : 'outlineGold'}
        className="w-full"
      >
        Get Started
      </Button>
    </motion.article>
  );
}
