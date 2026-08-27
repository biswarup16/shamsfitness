import { Users, Award, CalendarDays } from 'lucide-react';
import { images } from '../data/images';
import ScrollReveal from './ScrollReveal';
import Button from './Button';

const stats = [
  { icon: Users, value: '500+', label: 'Happy Members' },
  { icon: Award, value: '10+', label: 'Expert Trainers' },
  { icon: CalendarDays, value: '5+', label: 'Years of Excellence' },
];

export default function AboutSection({ showFullContent = false }) {
  return (
    <section className="bg-light-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image collage */}
          <ScrollReveal className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="col-span-2 overflow-hidden rounded-xl">
              <img
                src={images.about.main}
                alt="Shams Fitness & Spa gym interior"
                loading="lazy"
                className="h-56 sm:h-72 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl">
              <img
                src={images.about.spa}
                alt="Spa wellness setup"
                loading="lazy"
                className="h-36 sm:h-44 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl">
              <img
                src={images.about.massage}
                alt="Massage therapy session"
                loading="lazy"
                className="h-36 sm:h-44 w-full object-cover"
              />
            </div>
            <div className="col-span-2 overflow-hidden rounded-xl">
              <img
                src={images.about.sauna}
                alt="Sauna and steam facility"
                loading="lazy"
                className="h-32 sm:h-40 w-full object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div>
            <ScrollReveal>
              <span className="text-gold text-sm font-semibold uppercase tracking-[0.2em]">
                About Us
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl uppercase leading-none tracking-wide text-deep-black mt-3">
                Shams Fitness & Spa
              </h2>
              <p className="font-heading text-3xl sm:text-4xl uppercase text-gold mt-1">Hojai</p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="mt-6 text-charcoal/80 leading-relaxed">
                Shams Fitness & Spa is Hojai&apos;s premier destination where strength meets serenity.
                We combine world-class fitness facilities with luxury spa and wellness services under one roof,
                creating a complete experience for body and mind.
              </p>
              {showFullContent && (
                <p className="mt-4 text-charcoal/80 leading-relaxed">
                  From intense strength training and bodybuilding to restorative spa therapies and yoga,
                  our expert team is dedicated to helping you achieve your goals in an environment that
                  feels premium, professional, and welcoming.
                </p>
              )}
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <stat.icon className="h-5 w-5 text-gold mx-auto sm:mx-0 mb-2" aria-hidden="true" />
                  <p className="font-heading text-2xl sm:text-3xl text-deep-black">{stat.value}</p>
                  <p className="text-xs text-charcoal/60 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={0.3} className="mt-8">
              <Button to="/about" variant="dark">
                Learn More
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
