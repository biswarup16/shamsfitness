import { motion, useReducedMotion } from 'framer-motion';
import { Dumbbell, Users, Sparkles } from 'lucide-react';
import { images } from '../data/images';
import Button from './Button';

const features = [
  { icon: Dumbbell, label: 'Modern Equipment' },
  { icon: Users, label: 'Certified Trainers' },
  { icon: Sparkles, label: 'Relaxing Spa' },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-[80vh] md:min-h-[88vh] flex items-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={prefersReducedMotion ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={images.hero}
          alt="Athlete training at Shams Fitness & Spa"
          className="h-full w-full object-cover object-right"
          fetchPriority="high"
        />
      </motion.div>
      <div className="hero-overlay absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-28 md:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-4"
          >
            Premium Fitness & Wellness
          </motion.span>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.95] tracking-wide"
          >
            <span className="block text-white">Strong Body</span>
            <span className="block text-gold">Calm Mind</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-4 font-heading text-xl sm:text-2xl uppercase tracking-wider text-white/90"
          >
            Transform Your Life
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 text-base md:text-lg text-muted leading-relaxed max-w-lg"
          >
            Build strength, improve your fitness, and recharge your mind with a complete fitness and wellness experience in Hojai.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button to="/pricing" showArrow>
              Join Now
            </Button>
            <Button to="/services" variant="secondary">
              Explore Services
            </Button>
          </motion.div>

          <motion.ul
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 flex flex-wrap gap-6 md:gap-10"
          >
            {features.map((item, i) => (
              <motion.li
                key={item.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75 + i * 0.1 }}
                className="flex items-center gap-2 text-sm text-white/80"
              >
                <item.icon className="h-4 w-4 text-gold" aria-hidden="true" />
                <span className="uppercase tracking-wider text-xs font-medium">{item.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
