import ScrollReveal from './ScrollReveal';
import Button from './Button';

export default function PromoCTA() {
  return (
    <section className="gold-noise py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <span className="rounded-lg border-2 border-dashed border-deep-black/30 px-4 py-2 text-xs font-bold uppercase tracking-wider text-deep-black">
                Special Offer
              </span>
            </div>
            <div className="text-center lg:text-left flex-1">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide text-deep-black">
                Join Today & Get 20% Off
              </h2>
              <p className="mt-2 text-deep-black/70 text-sm md:text-base">
                Start your fitness journey with Shams Fitness & Spa.
              </p>
            </div>
            <Button to="/pricing" variant="dark">
              Claim Offer
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
