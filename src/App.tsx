import { useEffect, useState } from 'react';
import type {
  BuyerEnquiry,
  CropListing,
  CustomerEnquiry,
  LandAssessmentRequest,
  NewsArticle,
  PageRoute,
  ServiceItem,
  SiteSettings,
  WeatherLocationData,
} from './types';
import {
  loadAssessments,
  loadBuyerEnquiries,
  loadCropListings,
  loadEnquiries,
  loadNews,
  loadServices,
  loadSettings,
  saveAssessments,
  saveBuyerEnquiries,
  saveCropListings,
  saveEnquiries,
  saveNews,
  saveServices,
  saveSettings,
} from './lib/storage';
import { PRESET_LOCATIONS } from './lib/data';
import { fetchLiveWeather } from './lib/weather';
import { initTouchBloom } from './lib/touchBloom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { QuickContactBar } from './components/QuickContactBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { BarrenLandPage } from './pages/BarrenLandPage';
import { CropGuidePage } from './pages/CropGuidePage';
import { NewsPage } from './pages/NewsPage';
import { WeatherPage } from './pages/WeatherPage';
import { CropMarketPage } from './pages/CropMarketPage';
import { SmartFarmingPage } from './pages/SmartFarmingPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'about',
  'services',
  'barren-land',
  'crop-guide',
  'news',
  'weather',
  'market',
  'smart-farming',
  'contact',
  'admin',
]);

function readInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.has(hash) ? hash : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(readInitialRoute);
  const [services, setServices] = useState<ServiceItem[]>(() => loadServices());
  const [news, setNews] = useState<NewsArticle[]>(() => loadNews());
  const [listings, setListings] = useState<CropListing[]>(() => loadCropListings());
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => loadEnquiries());
  const [assessments, setAssessments] = useState<LandAssessmentRequest[]>(() => loadAssessments());
  const [buyerEnquiries, setBuyerEnquiries] = useState<BuyerEnquiry[]>(() => loadBuyerEnquiries());
  const [settings, setSettings] = useState<SiteSettings>(() => loadSettings());

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedService, setPreselectedService] = useState('');

  const [weather, setWeather] = useState<WeatherLocationData | null>(null);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHash = () => setRoute(readInitialRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Enable instant finger-touch & scroll-drag color reveal on mobile
  useEffect(() => initTouchBloom(), []);

  // Load real live weather once for default Indian agriculture hub (Hyderabad)
  useEffect(() => {
    let active = true;
    setWeatherLoading(true);
    fetchLiveWeather(PRESET_LOCATIONS[0])
      .then((data) => {
        if (active) {
          setWeather(data);
          setWeatherError(null);
        }
      })
      .catch(() => {
        if (active) {
          setWeatherError('Live weather feed is temporarily unreachable. Try searching again later.');
        }
      })
      .finally(() => {
        if (active) setWeatherLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    if (window.location.hash !== `#${nextRoute}`) {
      window.location.hash = nextRoute;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigate('contact');
  };

  const updateNews = (items: NewsArticle[]) => {
    setNews(items);
    saveNews(items);
  };

  const updateServices = (items: ServiceItem[]) => {
    setServices(items);
    saveServices(items);
  };

  const updateListings = (items: CropListing[]) => {
    setListings(items);
    saveCropListings(items);
  };

  const updateEnquiries = (items: CustomerEnquiry[]) => {
    setEnquiries(items);
    saveEnquiries(items);
  };

  const updateAssessments = (items: LandAssessmentRequest[]) => {
    setAssessments(items);
    saveAssessments(items);
  };

  const updateBuyerEnquiries = (items: BuyerEnquiry[]) => {
    setBuyerEnquiries(items);
    saveBuyerEnquiries(items);
  };

  const updateSettings = (next: SiteSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-neutral-950">
      <Header activeRoute={route} settings={settings} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            settings={settings}
            services={services}
            news={news}
            listings={listings}
            weather={weather}
            weatherError={weatherError}
            onNavigate={navigate}
            onOpenService={setSelectedService}
            onEnquireService={handleEnquireService}
          />
        )}
        {route === 'about' && <AboutPage settings={settings} onNavigate={navigate} />}
        {route === 'services' && (
          <ServicesPage
            services={services}
            settings={settings}
            onOpenService={setSelectedService}
            onEnquireService={handleEnquireService}
          />
        )}
        {route === 'barren-land' && (
          <BarrenLandPage
            settings={settings}
            onSubmitAssessment={(req) => updateAssessments([req, ...assessments])}
          />
        )}
        {route === 'crop-guide' && <CropGuidePage onEnquireSoil={handleEnquireService} />}
        {route === 'news' && <NewsPage news={news} settings={settings} />}
        {route === 'weather' && (
          <WeatherPage
            weather={weather}
            weatherError={weatherError}
            loading={weatherLoading}
            onUpdateWeather={setWeather}
            onSetError={setWeatherError}
            onSetLoading={setWeatherLoading}
          />
        )}
        {route === 'market' && (
          <CropMarketPage
            listings={listings}
            onAddListing={(item) => updateListings([item, ...listings])}
            onAddBuyerEnquiry={(enq) => updateBuyerEnquiries([enq, ...buyerEnquiries])}
          />
        )}
        {route === 'smart-farming' && (
          <SmartFarmingPage
            services={services}
            settings={settings}
            onOpenService={setSelectedService}
            onEnquireService={handleEnquireService}
          />
        )}
        {route === 'contact' && (
          <ContactPage
            settings={settings}
            services={services}
            preselectedService={preselectedService}
            onSubmitEnquiry={(enq) => updateEnquiries([enq, ...enquiries])}
          />
        )}
        {route === 'admin' && (
          <AdminPage
            news={news}
            services={services}
            listings={listings}
            enquiries={enquiries}
            assessments={assessments}
            buyerEnquiries={buyerEnquiries}
            settings={settings}
            onUpdateNews={updateNews}
            onUpdateServices={updateServices}
            onUpdateListings={updateListings}
            onUpdateEnquiries={updateEnquiries}
            onUpdateAssessments={updateAssessments}
            onUpdateBuyerEnquiries={updateBuyerEnquiries}
            onUpdateSettings={updateSettings}
          />
        )}
      </main>

      <Footer settings={settings} onNavigate={navigate} />

      <QuickContactBar settings={settings} />

      <ServiceModal
        service={selectedService}
        settings={settings}
        onClose={() => setSelectedService(null)}
        onEnquire={handleEnquireService}
      />
    </div>
  );
}
