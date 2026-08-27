import SEO from '../components/SEO';
import AboutSection from '../components/AboutSection';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { images } from '../data/images';
import { seo } from '../data/site';

export default function About() {
  return (
    <>
      <SEO {...seo.about} path="/about" />

      <section className="relative flex min-h-[40vh] items-end overflow-hidden pt-24">
        <img
          src={images.aboutPage.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/70 to-deep-black/40" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 md:px-6 lg:px-8">
          <h1 className="font-heading text-5xl sm:text-6xl uppercase tracking-wide text-white">
            About Us
          </h1>
          <p className="mt-3 text-muted max-w-xl">
            Discover the story behind Hojai&apos;s premier fitness and wellness destination.
          </p>
        </div>
      </section>

      <AboutSection showFullContent />

      <section className="section-dark-texture py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Mission"
            title="Strength Meets Serenity"
            subtitle="We believe true wellness comes from balancing physical power with mental calm."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ScrollReveal>
              <p className="text-muted leading-relaxed mb-4">
                At Shams Fitness & Spa, we&apos;ve built more than a gym — we&apos;ve created a sanctuary
                where members push their limits in the training zone and find complete restoration in
                our spa and wellness facilities.
              </p>
              <p className="text-muted leading-relaxed">
                Our mission is to make premium fitness and wellness accessible to the people of Hojai
                and surrounding areas, with expert guidance, modern equipment, and an atmosphere that
                motivates without intimidating.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="overflow-hidden rounded-xl">
                <img
                  src={images.aboutPage.team}
                  alt="Shams Fitness trainers and members"
                  loading="lazy"
                  className="w-full h-72 object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
