import { motion, useReducedMotion } from 'framer-motion';

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-xl aspect-[3/4] max-h-[420px]"
    >
      <img
        src={service.image}
        alt={service.title}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/70 to-deep-black/20 transition-opacity duration-500 group-hover:via-deep-black/60" />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-deep-black/50 text-gold backdrop-blur-sm transition-colors group-hover:border-gold group-hover:bg-gold/10">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-2xl uppercase tracking-wide text-white mb-2 transition-transform duration-300 group-hover:-translate-y-0.5">
          {service.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-2">
          {service.description}
        </p>
        <span className="mt-3 block h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-12" aria-hidden="true" />
      </div>
    </motion.article>
  );
}
