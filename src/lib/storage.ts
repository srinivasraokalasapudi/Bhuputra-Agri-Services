import type {
  BuyerEnquiry,
  CropListing,
  CustomerEnquiry,
  LandAssessmentRequest,
  NewsArticle,
  ServiceItem,
  SiteSettings,
} from '../types';
import { DEFAULT_SITE_SETTINGS, INITIAL_SERVICES, OFFICIAL_NEWS_PORTALS } from './data';

const KEYS = {
  services: 'bhuputra_services_v3',
  news: 'bhuputra_news_v2',
  listings: 'bhuputra_crop_listings_v1',
  enquiries: 'bhuputra_enquiries_v1',
  assessments: 'bhuputra_assessments_v1',
  buyerEnquiries: 'bhuputra_buyer_enquiries_v1',
  settings: 'bhuputra_settings_v2',
  adminPass: 'bhuputra_admin_pass_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadServices(): ServiceItem[] {
  return safeRead<ServiceItem[]>(KEYS.services, INITIAL_SERVICES);
}

export function saveServices(items: ServiceItem[]): void {
  safeWrite(KEYS.services, items);
}

export function loadNews(): NewsArticle[] {
  return safeRead<NewsArticle[]>(KEYS.news, OFFICIAL_NEWS_PORTALS);
}

export function saveNews(items: NewsArticle[]): void {
  safeWrite(KEYS.news, items);
}

export function loadCropListings(): CropListing[] {
  return safeRead<CropListing[]>(KEYS.listings, []);
}

export function saveCropListings(items: CropListing[]): void {
  safeWrite(KEYS.listings, items);
}

export function loadEnquiries(): CustomerEnquiry[] {
  return safeRead<CustomerEnquiry[]>(KEYS.enquiries, []);
}

export function saveEnquiries(items: CustomerEnquiry[]): void {
  safeWrite(KEYS.enquiries, items);
}

export function loadAssessments(): LandAssessmentRequest[] {
  return safeRead<LandAssessmentRequest[]>(KEYS.assessments, []);
}

export function saveAssessments(items: LandAssessmentRequest[]): void {
  safeWrite(KEYS.assessments, items);
}

export function loadBuyerEnquiries(): BuyerEnquiry[] {
  return safeRead<BuyerEnquiry[]>(KEYS.buyerEnquiries, []);
}

export function saveBuyerEnquiries(items: BuyerEnquiry[]): void {
  safeWrite(KEYS.buyerEnquiries, items);
}

export function loadSettings(): SiteSettings {
  const saved = safeRead<Partial<SiteSettings>>(KEYS.settings, {});
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...saved,
  };
}

export function saveSettings(settings: SiteSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function getAdminPasscode(): string | null {
  try {
    return localStorage.getItem(KEYS.adminPass);
  } catch {
    return null;
  }
}

export function setAdminPasscode(passcode: string): void {
  try {
    localStorage.setItem(KEYS.adminPass, passcode);
  } catch {
    // Ignore
  }
}

export function buildId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function normalizeIndianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function formatWhatsAppUrl(numberOrRaw: string, message: string): string | null {
  const normalized = normalizeIndianPhone(numberOrRaw);
  if (normalized.length < 10) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function formatTelUrl(numberOrRaw: string): string {
  const normalized = normalizeIndianPhone(numberOrRaw);
  return `tel:+${normalized}`;
}

export function openWhatsAppDirectly(numberOrRaw: string, message: string): void {
  const url = formatWhatsAppUrl(numberOrRaw, message);
  if (!url) return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
