export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'barren-land'
  | 'crop-guide'
  | 'news'
  | 'weather'
  | 'market'
  | 'smart-farming'
  | 'contact'
  | 'admin';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Core' | 'Irrigation & Water' | 'Technology' | 'Protected Farming' | 'Advisory';
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  idealFor: string;
  imageKey: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageKey: string;
  alt: string;
}

export type NewsCategory =
  | 'All'
  | 'Latest Agriculture News'
  | 'Government Agriculture Schemes'
  | 'Modern Farming Technologies'
  | 'Crop Updates'
  | 'Market News'
  | 'Organic Farming'
  | 'Soil Health'
  | 'Agricultural Machinery'
  | 'Drone Technology';

export interface NewsArticle {
  id: string;
  title: string;
  category: Exclude<NewsCategory, 'All'>;
  date: string;
  source: string;
  summary: string;
  url?: string;
  imageKey?: string;
  isOfficialPortal?: boolean;
  publishedByAdmin?: boolean;
}

export interface CropListing {
  id: string;
  cropName: string;
  variety: string;
  quantity: string;
  unit: string;
  location: string;
  state: string;
  harvestDate: string;
  expectedPrice: string;
  farmerName: string;
  phone: string;
  whatsapp: string;
  notes: string;
  imageUrl?: string;
  status: 'Active' | 'Pending Review' | 'Sold';
  createdAt: string;
}

export interface CustomerEnquiry {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  serviceRequired: string;
  location: string;
  message: string;
  status: 'New' | 'In Review' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface LandAssessmentRequest {
  id: string;
  ownerName: string;
  mobile: string;
  email: string;
  state: string;
  district: string;
  village: string;
  landAreaAcres: string;
  currentCondition: string;
  waterSource: string;
  notes: string;
  status: 'New' | 'Scheduled' | 'Completed';
  createdAt: string;
}

export interface BuyerEnquiry {
  id: string;
  listingId: string;
  cropName: string;
  buyerName: string;
  company: string;
  mobile: string;
  quantityNeeded: string;
  message: string;
  status: 'New' | 'Forwarded' | 'Closed';
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  email: string;
  address: string;
  mapsNote: string;
  newsApiNote: string;
  aboutMission: string;
  aboutVision: string;
  aboutSpecialty: string;
}

export interface WeatherCurrent {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
  time: string;
}

export interface WeatherDaily {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  precipitationProbability: number;
  windSpeedMax: number;
}

export interface WeatherLocationData {
  name: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  current: WeatherCurrent;
  daily: WeatherDaily[];
  fetchedAt: string;
}

export interface CropRecommendationResult {
  name: string;
  season: string;
  duration: string;
  waterNeed: string;
  soilSuitability: string;
  spacingNote: string;
  cultivationTip: string;
}
