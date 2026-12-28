import { Phone, MessageCircle, Instagram, ArrowUpRight } from 'lucide-react';
import type { PageRoute, SiteSettings } from '../types';
import { IMAGES } from '../lib/images';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ settings, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const telUrl = formatTelUrl(settings.phone);
  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to connect regarding your agricultural services.`,
  );

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={IMAGES.logo}
                alt="Bhuputra Agri Services logo"
                className="w-11 h-11 rounded-full object-contain bg-white p-0.5 shrink-0"
              />
              <div>
                <p className="font-serif text-lg font-medium tracking-tight text-white">
                  {settings.companyName}
                </p>
              </div>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">{settings.tagline}</p>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Information, soil-based guidance, and weather advisories provided on this platform are
              for general planning and should be validated against local field conditions and
              accredited agricultural specialists.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('barren-land')} className="hover:text-white transition-colors">
                  Barren Land Dev
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('smart-farming')} className="hover:text-white transition-colors">
                  Smart Farming
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              Farmer Tools
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <button type="button" onClick={() => onNavigate('crop-guide')} className="hover:text-white transition-colors">
                  Soil-Based Crop Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('weather')} className="hover:text-white transition-colors">
                  Live Weather Updates
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('news')} className="hover:text-white transition-colors">
                  Agriculture News &amp; Portals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('market')} className="hover:text-white transition-colors">
                  Crop Marketing Platform
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">
                  Admin Console
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-widest text-neutral-400">
              Direct Contact
            </h3>
            <div className="space-y-2.5 text-sm text-neutral-300">
              <a
                href={telUrl}
                className="flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 stroke-[1.5] text-neutral-400 shrink-0" />
                <span>{settings.phone}</span>
              </a>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.5] text-neutral-400 shrink-0" />
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] text-neutral-500" />
                </a>
              )}
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 stroke-[1.5] text-neutral-400 shrink-0" />
                  <span>@koteswararao_2025</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] text-neutral-500" />
                </a>
              )}
              <p className="text-neutral-400 text-xs leading-relaxed pt-1">{settings.address}</p>
            </div>
            <div className="pt-1 flex flex-wrap gap-2">
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium bg-white text-neutral-950 hover:bg-neutral-200 transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              )}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 text-xs font-medium border border-neutral-700 text-white hover:border-white transition-colors"
              >
                Enquiry Form
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            &copy; {year} {settings.companyName}. All rights reserved.
          </p>
          <p>No guaranteed agricultural income claims · Live weather powered by Open-Meteo</p>
        </div>
      </div>
    </footer>
  );
}
