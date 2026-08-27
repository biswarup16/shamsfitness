import { motion, useReducedMotion } from 'framer-motion';
import { featureStrip } from '../data/services';

export default function FeatureStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative z-20 -mt-8 md:-mt-12 px-4 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featureStrip.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-xl border border-white/10 bg-dark-card p-6 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_8px_32px_rgba(217,165,43,0.08)] hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-gold/20 text-gold transition-colors group-hover:border-gold group-hover:bg-gold/10">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl uppercase tracking-wide text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
