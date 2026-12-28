import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import type { CustomerEnquiry, ServiceItem, SiteSettings } from '../types';
import {
  buildId,
  formatTelUrl,
  formatWhatsAppUrl,
  openWhatsAppDirectly,
} from '../lib/storage';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  preselectedService: string;
  onSubmitEnquiry: (enquiry: CustomerEnquiry) => void;
}

export function ContactPage({
  settings,
  services,
  preselectedService,
  onSubmitEnquiry,
}: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    preselectedService || services[0]?.title || 'General Enquiry',
  );
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedWaText, setSubmittedWaText] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
    }
  }, [preselectedService]);

  const telUrl = formatTelUrl(settings.phone);
  const waUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to enquire about ${serviceRequired}.`,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobile.trim() || !message.trim()) {
      setError('Please complete Full Name, Mobile Number, and Message.');
      return;
    }
    if (mobile.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError(null);
    const enquiry: CustomerEnquiry = {
      id: buildId('enq'),
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      serviceRequired,
      location: location.trim(),
      message: message.trim(),
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    onSubmitEnquiry(enquiry);

    const waText =
      `Hello ${settings.companyName}, new website enquiry:\n` +
      `Name: ${enquiry.fullName}\n` +
      `Phone: ${enquiry.mobile}\n` +
      (enquiry.email ? `Email: ${enquiry.email}\n` : '') +
      `Service: ${enquiry.serviceRequired}\n` +
      (enquiry.location ? `Location: ${enquiry.location}\n` : '') +
      `Message: ${enquiry.message}`;

    setSubmittedWaText(waText);
    openWhatsAppDirectly(settings.whatsapp, waText);

    setFullName('');
    setMobile('');
    setEmail('');
    setLocation('');
    setMessage('');
  };

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-5">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              Contact Us
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950">
              Get in touch with {settings.companyName}.
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Call, message directly on WhatsApp, follow on Instagram, or submit the enquiry form
              below to open a pre-filled WhatsApp conversation immediately.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={telUrl}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 stroke-[1.75]" />
              <span>Call {settings.phone}</span>
            </a>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                <span>Direct WhatsApp</span>
              </a>
            )}
            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors"
              >
                <Instagram className="w-4 h-4 stroke-[1.75]" />
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Details Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-6">
                <h2 className="font-serif text-xl font-medium text-neutral-950 border-b border-neutral-200 pb-3">
                  Direct Channels
                </h2>
                <div className="space-y-5 text-sm">
                  <a
                    href={telUrl}
                    className="flex items-start gap-3 group hover:text-neutral-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                    <div>
                      <p className="text-xs text-neutral-500">Phone Number (Tap to Call)</p>
                      <p className="text-neutral-950 font-medium mt-0.5 tabular-nums underline underline-offset-4">
                        {settings.phone}
                      </p>
                    </div>
                  </a>

                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group hover:text-neutral-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                      <div>
                        <p className="text-xs text-neutral-500">WhatsApp Number (Direct Chat)</p>
                        <p className="text-neutral-950 font-medium mt-0.5 tabular-nums underline underline-offset-4 inline-flex items-center gap-1">
                          <span>+91 7396379891</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                        </p>
                      </div>
                    </a>
                  )}

                  {settings.instagram && (
                    <a
                      href={settings.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 group hover:text-neutral-600 transition-colors"
                    >
                      <Instagram className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                      <div>
                        <p className="text-xs text-neutral-500">Instagram Profile</p>
                        <p className="text-neutral-950 font-medium mt-0.5 underline underline-offset-4 inline-flex items-center gap-1">
                          <span>@koteswararao_2025</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                        </p>
                      </div>
                    </a>
                  )}

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                    <div>
                      <p className="text-xs text-neutral-500">Email Address</p>
                      <p className="text-neutral-900 font-medium mt-0.5">{settings.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                    <div>
                      <p className="text-xs text-neutral-500">Office Address</p>
                      <p className="text-neutral-800 leading-relaxed mt-0.5">{settings.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-2">
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                  Google Maps Location Placeholder
                </p>
                <div className="border border-dashed border-neutral-300 bg-neutral-50 p-6 text-center text-xs text-neutral-600 leading-relaxed">
                  {settings.mapsNote}
                </div>
              </div>
            </Reveal>

            {/* Form Column */}
            <Reveal delay={1} className="lg:col-span-7">
              <div className="bg-white border border-neutral-200 p-6 sm:p-10 space-y-6">
                <div className="space-y-1 border-b border-neutral-200 pb-4">
                  <h2 className="font-serif text-2xl font-medium text-neutral-950">
                    Contact Enquiry Form
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Submitting saves locally and opens your enquiry directly in WhatsApp ({settings.phone}).
                  </p>
                </div>

                {submittedWaText && (
                  <div className="border border-neutral-950 bg-neutral-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 stroke-[1.75] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-neutral-950">Enquiry ready for WhatsApp.</p>
                        <p className="text-neutral-600 text-xs mt-0.5">
                          If WhatsApp did not open automatically, click to send your message now.
                        </p>
                      </div>
                    </div>
                    <a
                      href={formatWhatsAppUrl(settings.whatsapp, submittedWaText) || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
                      <span>Open WhatsApp</span>
                    </a>
                  </div>
                )}

                {error && (
                  <p className="text-sm border border-neutral-950 bg-neutral-100 p-3 text-neutral-950">
                    {error}
                  </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-neutral-700">Full Name *</span>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-neutral-700">Mobile Number *</span>
                      <input
                        required
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950 tabular-nums"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-neutral-700">Email Address</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-neutral-700">Location</span>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Village, District, State"
                        className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Service Required</span>
                    <select
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Farmer Advisory Services">Farmer Advisory Services</option>
                      <option value="Crop Marketing Support">Crop Marketing Support</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Message *</span>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950 resize-y"
                      placeholder="Describe your land area, irrigation need, or question..."
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                      <span>Submit &amp; Send on WhatsApp</span>
                    </button>
                    <a
                      href={telUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 stroke-[1.75]" />
                      <span>Call {settings.phone}</span>
                    </a>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
