import SEO from '../components/SEO';
import Hero from '../components/Hero';
import FeatureStrip from '../components/FeatureStrip';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import PromoCTA from '../components/PromoCTA';
import { seo } from '../data/site';

export default function Home() {
  return (
    <>
      <SEO {...seo.home} path="/" />
      <Hero />
      <FeatureStrip />
      <AboutSection />
      <ServicesSection limit={6} />
      <PromoCTA />
    </>
  );
}
