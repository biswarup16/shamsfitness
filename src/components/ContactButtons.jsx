import { Phone, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '../data/site';

export default function ContactButtons() {
  const items = [
    {
      icon: Phone,
      label: 'Call us',
      href: `tel:${siteConfig.phone.replace(/\s/g, '')}`,
    },
    {
      icon: null,
      label: 'WhatsApp',
      href: siteConfig.social.whatsapp,
      whatsapp: true,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: siteConfig.social.instagram,
    },
    {
      icon: Facebook,
      label: 'Facebook',
      href: siteConfig.social.facebook,
    },
  ];

  return (
    <>
      {/* Desktop floating sidebar */}
      <div
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 md:flex"
        aria-label="Quick contact"
      >
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('tel') ? undefined : '_blank'}
            rel={item.href.startsWith('tel') ? undefined : 'noopener noreferrer'}
            className="group flex h-11 w-11 items-center justify-center border border-white/10 bg-charcoal/90 text-muted backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-gold hover:text-deep-black first:rounded-tl-lg last:rounded-bl-lg"
            aria-label={item.label}
          >
            {item.whatsapp ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            ) : (
              <item.icon className="h-4 w-4" aria-hidden="true" />
            )}
          </a>
        ))}
      </div>

      {/* Mobile compact FAB */}
      <div className="fixed bottom-6 right-4 z-40 flex gap-2 md:hidden">
        <a
          href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal border border-white/10 text-white shadow-lg hover:border-gold transition-colors"
          aria-label="Call us"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={siteConfig.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-deep-black shadow-lg hover:bg-gold-bright transition-colors"
          aria-label="WhatsApp"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </>
  );
}
