import {
  ArrowRight,
  ArrowUpRight,
  CloudSun,
  Droplets,
  Wind,
  Check,
  Phone,
  MessageCircle,
  Instagram,
} from 'lucide-react';
import type {
  CropListing,
  NewsArticle,
  PageRoute,
  ServiceItem,
  SiteSettings,
  WeatherLocationData,
} from '../types';
import { IMAGES } from '../lib/images';
import { BARREN_LAND_STEPS, HOME_GALLERY } from '../lib/data';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';
import { getWeatherDescription } from '../lib/weather';
import { StructureHub } from '../components/StructureHub';
import { PhotoGallery } from '../components/PhotoGallery';
import { Reveal } from '../components/Reveal';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HomePageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  news: NewsArticle[];
  listings: CropListing[];
  weather: WeatherLocationData | null;
  weatherError: string | null;
  onNavigate: (route: PageRoute) => void;
  onOpenService: (service: ServiceItem) => void;
  onEnquireService: (serviceTitle: string) => void;
}

export function HomePage({
  settings,
  services,
  news,
  listings,
  weather,
  weatherError,
  onNavigate,
  onOpenService,
  onEnquireService,
}: HomePageProps) {
  const HOME_FEATURED_IDS = [
    'satellite-field-analysis',
    'soil-testing',
    'drip-irrigation',
    'modern-farming-equipment',
    'water-management',
    'organic-soil-mulching',
    'protected-nursery-trays',
    'precision-agriculture',
  ];
  const featuredServices = HOME_FEATURED_IDS.map((id) => services.find((s) => s.id === id)).filter(
    (s): s is ServiceItem => Boolean(s),
  );
  const latestNews = news.slice(0, 3);
  const activeListings = listings.filter((l) => l.status === 'Active').slice(0, 3);
  const telUrl = formatTelUrl(settings.phone);
  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to enquire about your agricultural services.`,
  );

  return (
    <div className="page-enter">
      {/* HERO SECTION */}
      <section className="relative bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroSmartAgriculture}
            alt="Aerial view of organized green agricultural fields with modern irrigation"
            className="w-full h-full object-cover grayscale-[72%] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/92 via-neutral-950/60 to-neutral-950/42" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20 flex flex-col gap-16">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-neutral-300">
              {settings.companyName} · {settings.tagline}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.06] text-white">
              Transforming Agriculture Through Information, Innovation &amp; Technology.
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl">
              Your trusted digital agriculture partner for farming information, crop
              recommendations, weather updates, modern farming technologies, barren land
              development, and crop marketing solutions.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-white text-neutral-950 hover:bg-neutral-200 transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-white/60 text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              )}
            </div>
          </div>

          {/* Minimal aesthetic direct contact bar inside Hero footer */}
          <div className="border-t border-white/20 pt-5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-neutral-300">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={telUrl}
                className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 stroke-[1.5]" />
                <span>{settings.phone}</span>
              </a>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                  <span>Direct WhatsApp</span>
                </a>
              )}
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 stroke-[1.5]" />
                  <span>@koteswararao_2025</span>
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-white hover:text-neutral-300 transition-colors"
            >
              <span>Get Contact &amp; Enquiry</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WEBSITE STRUCTURE HUB (mirrors the attached 3x3 icon diagram) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mb-2">
              Platform Navigation
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950">
              Direct access to every service and farmer tool.
            </h2>
          </div>
          <StructureHub activeRoute="home" onNavigate={onNavigate} />
        </Reveal>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                    Company Introduction
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                    Built for landowners, growers, and practical field decisions.
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {settings.aboutMission}
                  </p>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {settings.aboutVision}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-neutral-950 hover:text-neutral-600 transition-colors"
                  >
                    <span>Read About Bhuputra</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                  </button>
                  <img
                    src={IMAGES.logo}
                    alt="Bhuputra Agri Services emblem"
                    className="w-12 h-12 rounded-full object-contain border border-neutral-200 bg-white p-0.5"
                  />
                </div>
              </div>

              <div
                data-photo-card=""
                className="lg:col-span-7 group overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[4/3] lg:aspect-auto lg:h-full"
              >
                <ImageWithFallback
                  imageKey="farmerAdvisory"
                  alt="Agricultural advisor reviewing crop leaf health directly with farmers in the field"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8-PHOTO EDITORIAL FIELD & IRRIGATION GALLERY */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <PhotoGallery
              eyebrow="Field & Irrigation Archive"
              heading="Modern irrigation, water storage, and cultivation in focus."
              description="Tap any photograph to open the full-resolution color view and send a direct WhatsApp enquiry."
              photos={HOME_GALLERY}
              settings={settings}
            />
          </Reveal>
        </div>
      </section>

      {/* BARREN LAND DEVELOPMENT — MAIN SPECIALTY */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                  Main Specialty
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                  From Barren Land to Productive Agricultural Land.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  We evaluate unused, fallow, and dryland acreage methodically—from soil testing and
                  water planning through crop suitability and market linkage. Outcomes depend on
                  soil, rainfall, and local management; we do not promise guaranteed income.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('barren-land')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                >
                  <span>Request Land Assessment</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <figure
                data-photo-card=""
                className="group border border-neutral-200 bg-white overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                  <ImageWithFallback
                    imageKey="barrenLandAssessment"
                    alt="Aerial view of barren dryland parcels requiring assessment and watershed planning"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5 flex items-center justify-between gap-4 border-t border-neutral-200">
                  <span className="text-sm font-medium text-neutral-950">
                    Stage 01 — Barren Land &amp; Contour Assessment
                  </span>
                  <span className="text-xs text-neutral-500 shrink-0">Site Survey</span>
                </figcaption>
              </figure>

              <figure className="group border border-neutral-200 bg-white overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                  <ImageWithFallback
                    imageKey="landTransformation"
                    alt="Before and after agricultural land transformation from cracked dry soil to irrigated green crop rows"
                    className="w-full h-full object-cover"
                    editorialMono={false}
                  />
                </div>
                <figcaption className="p-5 flex items-center justify-between gap-4 border-t border-neutral-200">
                  <span className="text-sm font-medium text-neutral-950">
                    Before &amp; After — Soil &amp; Water Restoration
                  </span>
                  <span className="text-xs text-neutral-500 shrink-0">Illustrative Comparison</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          {/* Responsive Process Strip (2-col clean grid on mobile, single row on desktop) */}
          <Reveal delay={2}>
            <div className="border-t border-b border-neutral-200 py-6 sm:py-8 bg-white px-4 sm:px-6 w-full max-w-full overflow-hidden">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
                {BARREN_LAND_STEPS.map((step, idx) => (
                  <div key={step.number} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-neutral-500 tabular-nums">
                        {step.number}
                      </span>
                      {idx < BARREN_LAND_STEPS.length - 1 && (
                        <span className="hidden lg:block h-px flex-1 bg-neutral-200" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-neutral-950 leading-snug">
                      {step.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 FEATURED AGRICULTURAL SERVICES (symmetric 4x2 grid) */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mb-2">
                  Our Agricultural Services
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                  Practical field technologies &amp; advisory.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-950 hover:text-neutral-600 transition-colors self-start sm:self-auto"
              >
                <span>View All {services.length} Services</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredServices.map((service, index) => {
              const serviceWa = formatWhatsAppUrl(
                settings.whatsapp,
                `Hello ${settings.companyName}, I would like to enquire about *${service.title}*.`,
              );
              return (
                <Reveal key={service.id} delay={((index % 4) as 0 | 1 | 2 | 3)}>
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
                        <h3 className="font-serif text-lg font-medium text-neutral-950 leading-snug">
                          {service.title}
                        </h3>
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
                          Details
                        </button>
                        {serviceWa ? (
                          <a
                            href={serviceWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 hover:text-neutral-950 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
                            <span>WhatsApp</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onEnquireService(service.title)}
                            className="text-xs font-medium text-neutral-600 hover:text-neutral-950 transition-colors"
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

      {/* WEATHER & CROP MARKETING SPLIT ROW */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Live Weather Preview */}
            <Reveal className="lg:col-span-5 flex flex-col">
              <div className="h-full border border-neutral-200 bg-neutral-950 text-white p-7 sm:p-8 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                      Weather Updates
                    </p>
                    <span className="text-xs text-neutral-400">Live via Open-Meteo</span>
                  </div>

                  {weather ? (
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-5xl font-normal tracking-tight tabular-nums">
                            {Math.round(weather.current.temperature)}°C
                          </p>
                          <p className="text-sm text-neutral-300 mt-2">
                            {weather.name}
                            {weather.region ? `, ${weather.region}` : ''}
                          </p>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            {getWeatherDescription(weather.current.weatherCode)}
                          </p>
                        </div>
                        <CloudSun className="w-10 h-10 stroke-[1.25] text-neutral-300 shrink-0" />
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-5 border-t border-neutral-800 text-sm">
                        <div className="flex items-center gap-2 text-neutral-300">
                          <Droplets className="w-4 h-4 stroke-[1.5] text-neutral-400" />
                          <span className="tabular-nums">
                            Humidity {Math.round(weather.current.humidity)}%
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-300">
                          <Wind className="w-4 h-4 stroke-[1.5] text-neutral-400" />
                          <span className="tabular-nums">
                            Wind {Math.round(weather.current.windSpeed)} km/h
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 space-y-2">
                      <p className="text-sm text-neutral-200">
                        {weatherError || 'Loading live meteorological data...'}
                      </p>
                      <p className="text-xs text-neutral-400">
                        Open the Weather page to search any district or village across India.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('weather')}
                  className="inline-flex items-center justify-between w-full px-5 py-3 text-sm font-medium bg-white text-neutral-950 hover:bg-neutral-200 transition-colors"
                >
                  <span>Open 7-Day Forecast Dashboard</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            </Reveal>

            {/* Crop Marketing Preview */}
            <Reveal delay={1} className="lg:col-span-7 flex flex-col">
              <div
                data-photo-card=""
                className="group h-full border border-neutral-200 bg-white flex flex-col justify-between overflow-hidden"
              >
                <div className="aspect-[16/8] overflow-hidden bg-neutral-100">
                  <ImageWithFallback
                    imageKey="cropMarketing"
                    alt="Farmers displaying freshly harvested tomatoes and vegetables at a local market yard"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="space-y-2 max-w-lg">
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                      Crop Marketing Platform
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950">
                      Connect harvests directly with buyers.
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {activeListings.length > 0
                        ? `${activeListings.length} farmer-submitted ${
                            activeListings.length === 1 ? 'listing is' : 'listings are'
                          } currently available to inspect.`
                        : 'Farmers can submit real produce listings directly with quantity, location, harvest date, and WhatsApp contact. Zero fabricated prices or fake buyers.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('market')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors shrink-0 self-start sm:self-auto"
                  >
                    <span>Explore Market</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* AGRICULTURE NEWS & OFFICIAL PORTALS */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mb-2">
                  Latest Agriculture News &amp; Resources
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                  Verified official portals &amp; bulletins.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-950 hover:text-neutral-600 transition-colors self-start sm:self-auto"
              >
                <span>All News &amp; Schemes</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>
          </Reveal>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 bg-white">
            {latestNews.map((item) => (
              <Reveal key={item.id}>
                <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-neutral-50 transition-colors">
                  <div className="space-y-1.5 max-w-3xl">
                    <p className="text-xs text-neutral-500">
                      {item.category} · {item.source} · {item.date}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{item.summary}</p>
                  </div>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 hover:text-neutral-600 shrink-0 self-start md:self-center"
                    >
                      <span>Open Portal</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate('news')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 hover:text-neutral-600 shrink-0 self-start md:self-center"
                    >
                      <span>Read Bulletin</span>
                      <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                    </button>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE BHUPUTRA */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                  Why Choose Bhuputra Agri Services
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                  Methodical planning without exaggerated promises.
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  Sound agriculture depends on local soil chemistry, water availability, climate
                  realism, and disciplined execution—never guesswork.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={telUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-950 bg-white hover:border-neutral-950 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 stroke-[1.75]" />
                    <span>{settings.phone}</span>
                  </a>
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {[
                  {
                    title: 'Dedicated Barren Land Focus',
                    body: 'Structured 7-stage process addressing topography, salinity, moisture capture, and phased cultivation.',
                  },
                  {
                    title: 'Soil-First Crop Recommendations',
                    body: 'Tailored by soil type, irrigation reliability, and season—with transparent local validation guidance.',
                  },
                  {
                    title: 'Live Meteorological Data',
                    body: 'Real-time Open-Meteo weather forecasts and wind/rainfall advisories for any village or town.',
                  },
                  {
                    title: 'Modern Technologies Demystified',
                    body: 'Practical planning for solar pumping, drip & sprinkler irrigation, farm ponds, shade-nets, and drones.',
                  },
                  {
                    title: 'Verified Agricultural Portals',
                    body: 'Direct links to official schemes, soil card portals, and mandi platforms instead of fabricated news.',
                  },
                  {
                    title: 'Transparent Farmer Marketplace',
                    body: 'Direct farmer-submitted crop listings and WhatsApp contact without synthetic buyer profiles.',
                  },
                ].map((point) => (
                  <div key={point.title} className="space-y-2 border-t border-neutral-300 pt-5">
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 stroke-[2] shrink-0 mt-1 text-neutral-950" />
                      <h3 className="text-base font-medium text-neutral-950">{point.title}</h3>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed pl-6">{point.body}</p>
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
