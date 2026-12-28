import {
  Home,
  Info,
  Sprout,
  Newspaper,
  CloudSun,
  Wheat,
  ShoppingCart,
  Satellite,
  Phone,
  Mountain,
  ArrowUpRight,
} from 'lucide-react';
import type { PageRoute } from '../types';

interface StructureHubProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  compact?: boolean;
  showHeader?: boolean;
}

const HUB_ITEMS: Array<{
  route: PageRoute;
  label: string;
  caption: string;
  icon: typeof Home;
}> = [
  { route: 'home', label: 'Home', caption: 'Overview & highlights', icon: Home },
  { route: 'about', label: 'About Us', caption: 'Mission & vision', icon: Info },
  { route: 'services', label: 'Our Services', caption: 'Full catalog', icon: Sprout },
  { route: 'news', label: 'Agri News', caption: 'Portals & bulletins', icon: Newspaper },
  { route: 'weather', label: 'Weather', caption: 'Live 7-day forecast', icon: CloudSun },
  { route: 'crop-guide', label: 'Crop Guide', caption: 'Soil-based advice', icon: Wheat },
  { route: 'market', label: 'Crop Market', caption: 'Farmer listings', icon: ShoppingCart },
  { route: 'smart-farming', label: 'Smart Farming', caption: 'Agri technologies', icon: Satellite },
  { route: 'contact', label: 'Contact', caption: 'Enquiries & support', icon: Phone },
];

export function StructureHub({
  activeRoute,
  onNavigate,
  compact = false,
  showHeader = true,
}: StructureHubProps) {
  return (
    <div
      className={`border border-neutral-200 bg-white ${
        compact ? 'p-4 sm:p-6' : 'p-6 sm:p-8 lg:p-10'
      }`}
    >
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <span className="font-sans text-sm sm:text-base font-semibold tracking-tight text-neutral-950 uppercase">
              Bhuputra Agri Services
            </span>
          </div>
          <span className="text-xs font-medium tracking-wide text-neutral-600">
            Website Directory — Select any section
          </span>
        </div>
      )}

      {/* Exact 3x3 minimal black-line icon grid matching the user's attached website structure diagram */}
      <div className="grid grid-cols-3 divide-x divide-y divide-neutral-200 border border-neutral-200">
        {HUB_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeRoute === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className={`group flex flex-col items-center justify-center text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-950 ${
                compact ? 'px-2 py-5 sm:py-6' : 'px-3 py-7 sm:py-10'
              } ${
                isActive
                  ? 'bg-neutral-950 text-white'
                  : 'bg-white text-neutral-950 hover:bg-neutral-50'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                className={`${
                  compact ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'
                } stroke-[1.5] mb-3 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                  isActive ? 'text-white' : 'text-neutral-950'
                }`}
              />
              <span
                className={`${
                  compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
                } font-medium tracking-tight`}
              >
                {item.label}
              </span>
              {!compact && (
                <span
                  className={`hidden sm:block text-xs mt-1 ${
                    isActive ? 'text-neutral-300' : 'text-neutral-500'
                  }`}
                >
                  {item.caption}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dedicated companion link for the flagship specialty */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-neutral-100">
        <button
          type="button"
          onClick={() => onNavigate('barren-land')}
          className="group inline-flex items-center gap-2.5 text-sm font-medium text-neutral-950 hover:text-neutral-600 transition-colors text-left"
        >
          <Mountain className="w-4 h-4 stroke-[1.5] shrink-0" />
          <span>Barren Land Development — Main Specialty</span>
          <ArrowUpRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('admin')}
          className="text-xs text-neutral-500 hover:text-neutral-950 underline underline-offset-4 transition-colors self-start sm:self-auto"
        >
          Admin Console
        </button>
      </div>
    </div>
  );
}
