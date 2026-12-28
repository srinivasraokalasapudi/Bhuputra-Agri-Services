import { useEffect, useState } from 'react';
import { Grid3X3, X, Phone, MessageCircle } from 'lucide-react';
import type { PageRoute, SiteSettings } from '../types';
import { IMAGES } from '../lib/images';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';
import { StructureHub } from './StructureHub';

interface HeaderProps {
  activeRoute: PageRoute;
  settings: SiteSettings;
  onNavigate: (route: PageRoute) => void;
}

const PRIMARY_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'home', label: 'Home' },
  { route: 'barren-land', label: 'Land Dev' },
  { route: 'services', label: 'Services' },
  { route: 'crop-guide', label: 'Crop Guide' },
  { route: 'weather', label: 'Weather' },
];

export function Header({ activeRoute, settings, onNavigate }: HeaderProps) {
  const [hubOpen, setHubOpen] = useState(false);

  useEffect(() => {
    if (!hubOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHubOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [hubOpen]);

  const handleSelect = (route: PageRoute) => {
    setHubOpen(false);
    onNavigate(route);
  };

  const telUrl = formatTelUrl(settings.phone);
  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to enquire about your services.`,
  );

  return (
    <>
      <header className="sticky top-0 z-40 h-14 sm:h-16 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto h-full px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Official logo + single-line wordmark */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            aria-label="Bhuputra Agri Services Home"
          >
            <img
              src={IMAGES.logo}
              alt="Bhuputra Agri Services logo"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-contain bg-white border border-neutral-200 shrink-0"
            />
            <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-neutral-950 whitespace-nowrap shrink-0">
              Bhuputra
            </span>
          </button>

          {/* Zone 2: 5 concise single-line text links (desktop) */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-600"
            aria-label="Primary Navigation"
          >
            {PRIMARY_LINKS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  data-active={isActive ? 'true' : 'false'}
                  className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-neutral-950' : 'hover:text-neutral-950'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact icons on mobile, single primary CTA on desktop */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={telUrl}
              className="sm:hidden inline-flex items-center justify-center w-9 h-9 border border-neutral-300 text-neutral-900 hover:border-neutral-950 transition-colors"
              aria-label={`Call ${settings.phone}`}
            >
              <Phone className="w-4 h-4 stroke-[1.75]" />
            </a>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex items-center justify-center w-9 h-9 bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                aria-label="WhatsApp Enquiry"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setHubOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-neutral-800 border border-neutral-300 hover:border-neutral-950 transition-colors whitespace-nowrap shrink-0"
              aria-label="Open full website directory"
            >
              <Grid3X3 className="w-4 h-4 stroke-[1.5]" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="hidden sm:inline-flex px-4 py-2 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
            >
              Get Our Services
            </button>
          </div>
        </div>
      </header>

      {/* Full Website Structure Directory Modal */}
      {hubOpen && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setHubOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Website Structure Navigation Directory"
        >
          <div
            className="modal-enter relative w-full max-w-3xl bg-white my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-8 pt-4 pb-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={IMAGES.logo}
                  alt="Bhuputra Agri Services logo"
                  className="w-8 h-8 rounded-full object-contain border border-neutral-200"
                />
                <span className="text-xs font-medium tracking-wide uppercase text-neutral-600">
                  All Pages &amp; Services
                </span>
              </div>
              <button
                type="button"
                onClick={() => setHubOpen(false)}
                className="p-2 text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                aria-label="Close directory"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>
            <div className="p-2 sm:p-4 pt-0">
              <StructureHub
                activeRoute={activeRoute}
                onNavigate={handleSelect}
                compact
                showHeader={false}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
