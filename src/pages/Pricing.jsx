import SEO from '../components/SEO';
import PricingCard from '../components/PricingCard';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { pricingPlans } from '../data/pricing';
import { seo } from '../data/site';

export default function Pricing() {
  return (
    <>
      <SEO {...seo.pricing} path="/pricing" />

      <section className="pt-28 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Membership"
            title="Choose Your Plan"
            subtitle="Flexible membership options designed to match your fitness goals and lifestyle."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {pricingPlans.map((plan, index) => (
              <PricingCard key={plan.id} plan={plan} index={index} />
            ))}
          </div>

          <ScrollReveal className="mt-12 text-center">
            <p className="text-sm text-muted max-w-lg mx-auto">
              All plans include access to our premium facilities. Contact us for annual membership
              discounts and corporate wellness packages.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
