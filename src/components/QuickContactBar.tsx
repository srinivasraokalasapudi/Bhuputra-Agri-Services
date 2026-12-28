import { Phone, MessageCircle, Instagram } from 'lucide-react';
import type { SiteSettings } from '../types';
import { formatTelUrl, formatWhatsAppUrl } from '../lib/storage';

interface QuickContactBarProps {
  settings: SiteSettings;
}

export function QuickContactBar({ settings }: QuickContactBarProps) {
  const telUrl = formatTelUrl(settings.phone);
  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to enquire about your agricultural services.`,
  );

  return (
    <div
      className="fixed bottom-3 right-3 z-30 flex items-center bg-neutral-950/92 backdrop-blur-sm text-white border border-neutral-700/80 shadow-md rounded-full overflow-hidden divide-x divide-neutral-700/70"
      aria-label="Quick Contact Actions"
    >
      <a
        href={telUrl}
        className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-2 text-xs font-medium hover:bg-neutral-800 active:bg-neutral-700 transition-colors whitespace-nowrap"
        aria-label={`Call ${settings.phone}`}
        title={`Call ${settings.phone}`}
      >
        <Phone className="w-3.5 h-3.5 stroke-[1.75]" />
        <span className="hidden sm:inline">Call</span>
      </a>
      {waUrl && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-2 text-xs font-medium hover:bg-neutral-800 active:bg-neutral-700 transition-colors whitespace-nowrap"
          aria-label="Chat on WhatsApp"
          title="Open WhatsApp Enquiry"
        >
          <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
      {settings.instagram && (
        <a
          href={settings.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-2 text-xs font-medium hover:bg-neutral-800 active:bg-neutral-700 transition-colors whitespace-nowrap"
          aria-label="Visit Instagram Profile"
          title="Visit Instagram"
        >
          <Instagram className="w-3.5 h-3.5 stroke-[1.75]" />
          <span className="hidden sm:inline">Instagram</span>
        </a>
      )}
    </div>
  );
}
