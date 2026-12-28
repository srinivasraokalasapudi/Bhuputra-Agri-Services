import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { ServiceItem, SiteSettings } from '../types';
import { formatWhatsAppUrl } from '../lib/storage';
import { Reveal } from '../components/Reveal';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface ServicesPageProps {
  services: ServiceItem[];
  settings: SiteSettings;
  onOpenService: (service: ServiceItem) => void;
  onEnquireService: (serviceTitle: string) => void;
}

const CATEGORIES = ['All', 'Core', 'Irrigation & Water', 'Technology', 'Protected Farming', 'Advisory'] as const;

export function ServicesPage({
  services,
  settings,
  onOpenService,
  onEnquireService,
}: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              Our Services · {services.length} Programs
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950">
              Complete agricultural development &amp; irrigation catalog.
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Select any service below to read deliverables and suitability notes, or message
              directly on WhatsApp ({settings.phone}).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Filter services">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-neutral-950 text-white border-neutral-950'
                      : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-950 hover:text-neutral-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((service, idx) => {
              const waUrl = formatWhatsAppUrl(
                settings.whatsapp,
                `Hello ${settings.companyName}, I would like to enquire about *${service.title}*.`,
              );
              return (
                <Reveal key={service.id} delay={((idx % 4) as 0 | 1 | 2 | 3)}>
                  <article
                    data-photo-card=""
                    className="group h-full flex flex-col border border-neutral-200 bg-white hover:border-neutral-950 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenService(service)}
                      className="block aspect-[4/3] overflow-hidden bg-neutral-100 text-left"
                    >
                      <ImageWithFallback
                        imageKey={service.imageKey}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        <p className="text-[11px] text-neutral-500">{service.category}</p>
                        <h2 className="font-serif text-lg font-medium text-neutral-950 leading-snug">
                          {service.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenService(service)}
                          className="text-xs font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600 transition-colors"
                        >
                          Learn More
                        </button>
                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                          >
                            <MessageCircle className="w-3 h-3 stroke-[1.75]" />
                            <span>WhatsApp</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onEnquireService(service.title)}
                            className="px-2.5 py-1.5 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                          >
                            Enquire
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
