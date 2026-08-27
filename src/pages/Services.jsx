import SEO from '../components/SEO';
import ServicesSection from '../components/ServicesSection';
import PromoCTA from '../components/PromoCTA';
import { images } from '../data/images';
import { seo } from '../data/site';

export default function Services() {
  return (
    <>
      <SEO {...seo.services} path="/services" />

      <section className="relative flex min-h-[40vh] items-end overflow-hidden pt-24">
        <img
          src={images.servicesPage.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/70 to-deep-black/40" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 md:px-6 lg:px-8">
          <h1 className="font-heading text-5xl sm:text-6xl uppercase tracking-wide text-white">
            Our Services
          </h1>
          <p className="mt-3 text-muted max-w-xl">
            From intense workouts to restorative spa treatments — everything you need under one roof.
          </p>
        </div>
      </section>

      <ServicesSection showAll />
      <PromoCTA />
    </>
  );
}
