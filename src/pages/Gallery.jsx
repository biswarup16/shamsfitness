import SEO from '../components/SEO';
import GalleryGrid from '../components/GalleryGrid';
import SectionHeading from '../components/SectionHeading';
import { seo } from '../data/site';

export default function Gallery() {
  return (
    <>
      <SEO {...seo.gallery} path="/gallery" />

      <section className="pt-28 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Our Space"
            subtitle="Explore our premium gym, spa, wellness facilities, and expert trainers in action."
          />
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
