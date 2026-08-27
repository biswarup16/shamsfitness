import { Instagram, Facebook } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function TrainerCard({ trainer, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group overflow-hidden rounded-xl border border-white/5 bg-dark-card transition-all duration-500 hover:border-gold/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={trainer.image}
          alt={`${trainer.name} — ${trainer.specialty}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-heading text-2xl uppercase tracking-wide text-white">
            {trainer.name}
          </h3>
          <p className="text-gold text-sm font-medium mt-1">{trainer.specialty}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wider text-muted mb-3">
          {trainer.experience} Experience
        </p>
        <p className="text-sm text-muted leading-relaxed mb-4">{trainer.bio}</p>
        <div className="flex gap-2">
          <a
            href={trainer.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted hover:border-gold hover:text-gold transition-colors"
            aria-label={`${trainer.name} on Instagram`}
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={trainer.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted hover:border-gold hover:text-gold transition-colors"
            aria-label={`${trainer.name} on Facebook`}
          >
            <Facebook className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
