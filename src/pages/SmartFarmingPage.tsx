import { MessageCircle, Phone } from 'lucide-react';
import type { ServiceItem, SiteSettings } from '../types';
import { ADVISORY_TOPICS, SMART_IRRIGATION_GALLERY } from '../lib/data';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';
import { Reveal } from '../components/Reveal';
import { PhotoGallery } from '../components/PhotoGallery';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface SmartFarmingPageProps {
  services: ServiceItem[];
  settings: SiteSettings;
  onOpenService: (service: ServiceItem) => void;
  onEnquireService: (serviceTitle: string) => void;
}

const SMART_TECH_IDS = new Set([
  'drip-irrigation',
  'greenhouse-farming',
  'satellite-field-analysis',
  'soil-testing',
  'modern-farming-equipment',
  'orchard-drip-planning',
  'pulse-intercropping',
  'dryland-agriculture',
]);

export function SmartFarmingPage({
  services,
  settings,
  onOpenService,
  onEnquireService,
}: SmartFarmingPageProps) {
  const smartServices = services.filter((s) => SMART_TECH_IDS.has(s.id));
  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to request farmer advisory or smart irrigation guidance.`,
  );
  const telUrl = formatTelUrl(settings.phone);

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-4">
          <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
            Smart Agriculture &amp; Irrigation Systems
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950 max-w-3xl">
            Field-tested systems for water, soil, crop, and input management.
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
            Explore updated irrigation, rainwater harvesting, protected cultivation, and precision
            technologies. Tap any card to inspect details or message directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* 8-Photo Smart Farming & Irrigation Showcase */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <PhotoGallery
              eyebrow="Irrigation & Technology Gallery"
              heading="Eight updated water and smart-farming installations."
              description="Tap any photo to open full-color high resolution and enquire directly via WhatsApp."
              photos={SMART_IRRIGATION_GALLERY}
              settings={settings}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {smartServices.map((service, idx) => {
              const itemWa = formatWhatsAppUrl(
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
                          className="text-xs font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
                        >
                          Learn More
                        </button>
                        {itemWa ? (
                          <a
                            href={itemWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                          >
                            <MessageCircle className="w-3 h-3 stroke-[1.75]" />
                            <span>Enquire</span>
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

      {/* Farmer Advisory Services */}
      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                  Farmer Advisory Services
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                  Direct agronomic assistance across every crop stage.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Reach out for structured information on cultivation practices, soil care, IPM
                  pest management, irrigation timing, post-harvest handling, and official scheme
                  documentation.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  )}
                  <a
                    href={telUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-950 bg-white hover:border-neutral-950 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 stroke-[1.75]" />
                    <span>{settings.phone}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-neutral-300 border-t border-b border-neutral-300">
                {ADVISORY_TOPICS.map((topic, idx) => (
                  <div key={topic.title} className="py-5 flex items-start gap-4">
                    <span className="font-mono text-xs text-neutral-500 tabular-nums pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-medium text-neutral-950">{topic.title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
