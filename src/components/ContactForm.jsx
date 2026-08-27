import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';
import { siteConfig } from '../data/site';
import { images } from '../data/images';
import { services } from '../data/services';
import ScrollReveal from './ScrollReveal';
import Button from './Button';

const initialForm = { name: '', phone: '', email: '', service: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[+\d\s-]{10,}$/.test(form.phone)) newErrors.phone = 'Enter a valid phone number';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm(initialForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <ScrollReveal>
              <h2 className="font-heading text-4xl sm:text-5xl uppercase tracking-wide text-white">
                Start Your Journey
              </h2>
              <p className="mt-4 text-muted leading-relaxed max-w-md">
                Ready to transform your body and mind? Reach out to us and take the first step toward
                a healthier, stronger you at Hojai&apos;s premium fitness and wellness destination.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Location</p>
                  <p className="text-sm text-muted">{siteConfig.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Phone</p>
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="text-sm text-muted hover:text-gold transition-colors">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-muted hover:text-gold transition-colors">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Opening Hours</p>
                  <p className="text-sm text-muted">{siteConfig.hours}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
              <Button href={siteConfig.social.whatsapp} variant="primary">
                WhatsApp
              </Button>
              <Button href={siteConfig.social.instagram} variant="outlineGold">
                <Instagram className="h-4 w-4 mr-1" /> Instagram
              </Button>
              <Button href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} variant="secondary">
                Call Now
              </Button>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-white/10 bg-dark-card p-6 md:p-8"
            >
              {submitted && (
                <div className="mb-6 rounded-lg border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-gold" role="status">
                  Thank you! Your message has been received. We&apos;ll get back to you soon.
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white mb-1.5">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className={`w-full rounded-lg border bg-charcoal px-4 py-3 text-sm text-white placeholder:text-muted/50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                      errors.name ? 'border-red-500' : 'border-white/10 focus:border-gold/50'
                    }`}
                    placeholder="Your full name"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white mb-1.5">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={`w-full rounded-lg border bg-charcoal px-4 py-3 text-sm text-white placeholder:text-muted/50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                        errors.phone ? 'border-red-500' : 'border-white/10 focus:border-gold/50'
                      }`}
                      placeholder="+91 70000 00000"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-1.5">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={`w-full rounded-lg border bg-charcoal px-4 py-3 text-sm text-white placeholder:text-muted/50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-gold/50'
                      }`}
                      placeholder="you@email.com"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-white mb-1.5">Service</label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-white/10 bg-charcoal px-4 py-3 text-sm text-white transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50"
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white mb-1.5">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className={`w-full rounded-lg border bg-charcoal px-4 py-3 text-sm text-white placeholder:text-muted/50 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 resize-none ${
                      errors.message ? 'border-red-500' : 'border-white/10 focus:border-gold/50'
                    }`}
                    placeholder="Tell us about your fitness goals..."
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </div>
            </form>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-12">
          <div className="overflow-hidden rounded-xl border border-white/10 aspect-[16/7] md:aspect-[21/7]">
            <iframe
              src={images.contact.map}
              title="Shams Fitness & Spa location on Google Maps"
              className="h-full w-full grayscale opacity-80 hover:opacity-100 transition-opacity"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
