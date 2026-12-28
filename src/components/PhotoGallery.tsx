import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Phone, MessageCircle, Maximize2 } from 'lucide-react';
import type { GalleryPhoto, SiteSettings } from '../types';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface PhotoGalleryProps {
  heading: string;
  eyebrow: string;
  description?: string;
  photos: GalleryPhoto[];
  settings: SiteSettings;
}

export function PhotoGallery({
  heading,
  eyebrow,
  description,
  photos,
  settings,
}: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const waUrl = activePhoto
    ? formatWhatsAppUrl(
        settings.whatsapp,
        `Hello ${settings.companyName}, I saw "${activePhoto.title}" (${activePhoto.category}) on your website and would like more details.`,
      )
    : null;
  const telUrl = formatTelUrl(settings.phone);

  return (
    <>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              {eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
              {heading}
            </h2>
            {description && (
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <span className="font-mono text-xs text-neutral-500 tabular-nums shrink-0">
            {String(photos.length).padStart(2, '0')} Field Photographs
          </span>
        </div>

        {/* Large, clean 1-col mobile / 2-col tablet / 4-col desktop contact-sheet gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-px sm:bg-neutral-200 sm:border sm:border-neutral-200">
          {photos.map((photo, idx) => (
            <Reveal key={photo.id} delay={((idx % 3) as 0 | 1 | 2)}>
              <button
                type="button"
                data-photo-card=""
                onClick={() => setActiveIndex(idx)}
                className="group relative w-full h-full flex flex-col bg-white border border-neutral-200 sm:border-0 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neutral-950"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <ImageWithFallback
                    imageKey={photo.imageKey}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className="absolute top-3 right-3 p-2 bg-white/95 text-neutral-950 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-3.5 h-3.5 stroke-[1.75]" />
                  </span>
                </div>
                <div className="p-4 sm:p-4 flex-1 flex flex-col justify-between gap-1.5 border-t border-neutral-200">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                    <span className="truncate">{photo.category}</span>
                    <span className="font-mono tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="font-serif text-lg sm:text-base font-medium leading-snug text-neutral-950">
                    {photo.title}
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed sm:hidden">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Aesthetic Full-Color Lightbox Viewer */}
      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="modal-enter relative w-full max-w-4xl bg-white border border-neutral-200 overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-neutral-950 overflow-hidden">
              <ImageWithFallback
                imageKey={activePhoto.imageKey}
                alt={activePhoto.alt}
                className="w-full h-full object-cover"
                editorialMono={false}
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute top-3 right-3 p-2 bg-white text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
                aria-label="Close photograph viewer"
              >
                <X className="w-4 h-4 stroke-[1.75]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/95 text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.75]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/95 text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-5 h-5 stroke-[1.75]" />
              </button>
            </div>

            <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1 max-w-xl">
                <p className="text-xs text-neutral-500">
                  <span className="font-mono tabular-nums mr-2">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(photos.length).padStart(2, '0')}
                  </span>
                  {activePhoto.category}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-neutral-950">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{activePhoto.caption}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
                <a
                  href={telUrl}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 stroke-[1.75]" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
