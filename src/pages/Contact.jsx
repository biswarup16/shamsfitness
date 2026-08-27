import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';
import { seo } from '../data/site';

export default function Contact() {
  return (
    <>
      <SEO {...seo.contact} path="/contact" />
      <div className="pt-16">
        <ContactForm />
      </div>
    </>
  );
}
