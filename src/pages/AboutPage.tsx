import { ArrowRight } from 'lucide-react';
import type { PageRoute, SiteSettings } from '../types';
import { IMAGES } from '../lib/images';
import { Reveal } from '../components/Reveal';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface AboutPageProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ settings, onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                About Us
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-neutral-950">
                {settings.companyName}
              </h1>
              <p className="text-lg text-neutral-800 leading-relaxed font-serif italic">
                &ldquo;{settings.tagline}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-2xl">
                Bhuputra Agri Services is a digital agriculture and agricultural advisory platform
                built to bridge the gap between idle rural land, practical agronomy, modern farming
                infrastructure, and transparent market opportunities.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-neutral-200 bg-white p-4 flex items-center justify-center">
                <img
                  src={IMAGES.logo}
                  alt="Official Bhuputra Agri Services circular emblem"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border-t border-neutral-950 pt-6 space-y-3">
                <p className="font-mono text-xs text-neutral-500">01</p>
                <h2 className="font-serif text-2xl font-medium text-neutral-950">Our Mission</h2>
                <p className="text-sm text-neutral-700 leading-relaxed">{settings.aboutMission}</p>
              </div>
              <div className="border-t border-neutral-950 pt-6 space-y-3">
                <p className="font-mono text-xs text-neutral-500">02</p>
                <h2 className="font-serif text-2xl font-medium text-neutral-950">Our Vision</h2>
                <p className="text-sm text-neutral-700 leading-relaxed">{settings.aboutVision}</p>
              </div>
              <div className="border-t border-neutral-950 pt-6 space-y-3">
                <p className="font-mono text-xs text-neutral-500">03</p>
                <h2 className="font-serif text-2xl font-medium text-neutral-950">Our Specialty</h2>
                <p className="text-sm text-neutral-700 leading-relaxed">{settings.aboutSpecialty}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div
                data-photo-card=""
                className="lg:col-span-6 group border border-neutral-200 overflow-hidden bg-neutral-100 aspect-[4/3] lg:aspect-auto"
              >
                <ImageWithFallback
                  imageKey="satelliteFieldAnalysis"
                  alt="Aerial view of planned agricultural plots and irrigation canals"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                    Working Standards
                  </p>
                  <h2 className="font-serif text-3xl font-medium tracking-tight text-neutral-950">
                    Grounded information before capital expenditure.
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    Developing unused agricultural land carries real soil, water, weather, and
                    price variables. Rather than making unrealistic yield or income promises, we
                    organize field checklists, soil testing awareness, water budgeting, and official
                    government portal references so landowners can make informed decisions step by
                    step.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-200">
                  <button
                    type="button"
                    onClick={() => onNavigate('barren-land')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                  >
                    <span>Explore Barren Land Development</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="px-5 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors"
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
