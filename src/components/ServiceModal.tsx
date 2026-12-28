import { useEffect } from 'react';
import { X, ArrowRight, Check, Phone, MessageCircle } from 'lucide-react';
import type { ServiceItem, SiteSettings } from '../types';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';
import { ImageWithFallback } from './ImageWithFallback';

interface ServiceModalProps {
  service: ServiceItem | null;
  settings: SiteSettings;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

export function ServiceModal({ service, settings, onClose, onEnquire }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to enquire about *${service.title}*.`,
  );
  const telUrl = formatTelUrl(settings.phone);

  return (
    <div
      className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
    >
      <div
        className="modal-enter w-full max-w-3xl bg-white border border-neutral-200 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-72 bg-neutral-100 overflow-hidden">
          <ImageWithFallback
            imageKey={service.imageKey}
            alt={service.imageAlt}
            className="w-full h-full object-cover"
            editorialMono={false}
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white text-neutral-950 border border-neutral-200 hover:bg-neutral-950 hover:text-white transition-colors"
            aria-label="Close service details"
          >
            <X className="w-4 h-4 stroke-[1.75]" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs text-neutral-500 mb-1">{service.category}</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950">
              {service.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
            {service.fullDescription}
          </p>

          <div className="border-t border-neutral-200 pt-5 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              Key Deliverables
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-800">
                  <Check className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-neutral-50 border border-neutral-200 p-4">
            <p className="text-xs font-medium text-neutral-500 mb-1">Ideal For</p>
            <p className="text-sm text-neutral-800">{service.idealFor}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-100">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={telUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 stroke-[1.75]" />
                <span className="tabular-nums">{settings.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEnquire(service.title);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors whitespace-nowrap"
              >
                <span>Enquiry Form</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                <span>WhatsApp Enquiry</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
