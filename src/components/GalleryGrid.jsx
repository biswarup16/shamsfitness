import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { images } from '../data/images';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'gym', label: 'Gym' },
  { id: 'spa', label: 'Spa' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'wellness', label: 'Wellness' },
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    activeCategory === 'all'
      ? images.gallery
      : images.gallery.filter((item) => item.category === activeCategory);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = () => {
    setLightboxIndex((prev) => (prev + 1) % filtered.length);
  };

  const goPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
              activeCategory === cat.id
                ? 'border-gold bg-gold/10 text-gold'
                : 'border-white/10 text-muted hover:border-gold/40 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filtered.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={() => openLightbox(index)}
            className="group relative block w-full overflow-hidden rounded-xl break-inside-avoid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{
                aspectRatio: item.aspect === 'portrait' ? '3/4' : '4/3',
              }}
            />
            <div className="absolute inset-0 bg-deep-black/0 group-hover:bg-deep-black/40 transition-colors duration-500" />
            <span className="absolute bottom-3 left-3 rounded bg-deep-black/70 px-2 py-1 text-xs uppercase tracking-wider text-gold opacity-0 group-hover:opacity-100 transition-opacity">
              {item.category}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-deep-black/95 p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold transition-colors z-10"
              aria-label="Close viewer"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <motion.img
              key={filtered[lightboxIndex]?.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              src={filtered[lightboxIndex]?.src}
              alt={filtered[lightboxIndex]?.alt}
              className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-gold hover:text-gold transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
