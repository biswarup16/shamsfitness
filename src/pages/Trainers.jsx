import SEO from '../components/SEO';
import TrainerCard from '../components/TrainerCard';
import SectionHeading from '../components/SectionHeading';
import PromoCTA from '../components/PromoCTA';
import { trainers } from '../data/trainers';
import { seo } from '../data/site';

export default function Trainers() {
  return (
    <>
      <SEO {...seo.trainers} path="/trainers" />

      <section className="pt-28 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Team"
            title="Expert Trainers"
            subtitle="Meet the certified professionals dedicated to guiding your fitness and wellness journey."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map((trainer, index) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={index} />
            ))}
          </div>
        </div>
      </section>

      <PromoCTA />
    </>
  );
}
