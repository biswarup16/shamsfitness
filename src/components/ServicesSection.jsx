import { services } from '../data/services';
import SectionHeading from './SectionHeading';
import ServiceCard from './ServiceCard';
import Button from './Button';
import ScrollReveal from './ScrollReveal';

export default function ServicesSection({ showAll = false, limit = 6 }) {
  const displayed = showAll ? services : services.slice(0, limit);

  return (
    <section className="section-dark-texture py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="What We Offer"
          subtitle="Comprehensive fitness and wellness programs designed for every goal and lifestyle."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {displayed.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {!showAll && (
          <ScrollReveal className="mt-12 text-center">
            <Button to="/services" variant="outlineGold">
              View All Services
            </Button>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
