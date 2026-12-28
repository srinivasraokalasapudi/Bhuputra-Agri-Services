import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import type { LandAssessmentRequest, SiteSettings } from '../types';
import {
  BARREN_LAND_CAPABILITIES,
  BARREN_LAND_GALLERY,
  BARREN_LAND_STEPS,
  INDIAN_STATES,
  WATER_OPTIONS,
} from '../lib/data';
import {
  buildId,
  formatTelUrl,
  formatWhatsAppUrl,
  openWhatsAppDirectly,
} from '../lib/storage';
import { Reveal } from '../components/Reveal';
import { PhotoGallery } from '../components/PhotoGallery';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface BarrenLandPageProps {
  settings: SiteSettings;
  onSubmitAssessment: (req: LandAssessmentRequest) => void;
}

export function BarrenLandPage({ settings, onSubmitAssessment }: BarrenLandPageProps) {
  const [ownerName, setOwnerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('Telangana');
  const [district, setDistrict] = useState('');
  const [village, setVillage] = useState('');
  const [landAreaAcres, setLandAreaAcres] = useState('');
  const [currentCondition, setCurrentCondition] = useState('Fallow / Unused Dryland');
  const [waterSource, setWaterSource] = useState(WATER_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const telUrl = formatTelUrl(settings.phone);
  const quickWaUrl = formatWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.companyName}, I would like to request a Barren Land Development assessment.`,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!ownerName.trim() || !mobile.trim() || !district.trim() || !landAreaAcres.trim()) {
      setError('Please complete Owner Name, Mobile Number, District, and Land Area.');
      return;
    }
    if (mobile.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError(null);
    const req: LandAssessmentRequest = {
      id: buildId('land'),
      ownerName: ownerName.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      state,
      district: district.trim(),
      village: village.trim(),
      landAreaAcres: landAreaAcres.trim(),
      currentCondition,
      waterSource,
      notes: notes.trim(),
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    onSubmitAssessment(req);

    const waText =
      `Hello ${settings.companyName}, I am requesting a *Land Assessment*:\n` +
      `Name: ${req.ownerName}\n` +
      `Phone: ${req.mobile}\n` +
      `Location: ${req.village ? `${req.village}, ` : ''}${req.district}, ${req.state}\n` +
      `Area: ${req.landAreaAcres} Acres\n` +
      `Condition: ${req.currentCondition}\n` +
      `Water: ${req.waterSource}` +
      (req.notes ? `\nNotes: ${req.notes}` : '');

    setSubmittedMessage(waText);
    openWhatsAppDirectly(settings.whatsapp, waText);

    setOwnerName('');
    setMobile('');
    setEmail('');
    setDistrict('');
    setVillage('');
    setLandAreaAcres('');
    setNotes('');
  };

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                Main Specialty
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08] text-neutral-950">
                From Barren Land to Productive Agricultural Land.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                We help landowners and farmers systematically explore the agricultural potential of
                unused, stony, saline, or rainfed land. Actual yields and financial returns depend
                on soil chemistry, water reliability, climate, and field management—no guaranteed
                agricultural income is promised.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="#land-assessment-form"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                >
                  <span>Request Land Assessment</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                </a>
                {quickWaUrl && (
                  <a
                    href={quickWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="group border border-neutral-200 bg-white overflow-hidden">
              <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                <ImageWithFallback
                  imageKey="barrenLandAssessment"
                  alt="Aerial barren landscape showing eroded gullies and unused parcels"
                  className="w-full h-full object-cover"
                  editorialMono={false}
                />
              </div>
              <figcaption className="p-4 border-t border-neutral-200 text-xs text-neutral-600">
                Baseline condition review: terrain contours, rocky outcrops, and runoff paths.
              </figcaption>
            </figure>

            <figure className="group border border-neutral-200 bg-white overflow-hidden">
              <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                <ImageWithFallback
                  imageKey="landTransformation"
                  alt="Before and after split photograph comparing dry cracked soil with lush green irrigated crop rows"
                  className="w-full h-full object-cover"
                  editorialMono={false}
                />
              </div>
              <figcaption className="p-4 border-t border-neutral-200 text-xs text-neutral-600">
                Illustrative transformation: degraded dry soil restored with organic matter and structured irrigation.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 8-Photo Land Reclamation Gallery */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <PhotoGallery
              eyebrow="Stage-by-Stage Visual Archive"
              heading="Eight stages of soil, water, and plantation recovery."
              description="Click any photograph to view full resolution and enquire directly via WhatsApp."
              photos={BARREN_LAND_GALLERY}
              settings={settings}
            />
          </Reveal>
        </div>
      </section>

      {/* 7-Step Process */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <div className="mb-10">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mb-2">
                Transformation Workflow
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-neutral-950">
                Seven-stage land reclamation process.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
              {BARREN_LAND_STEPS.map((step) => (
                <div key={step.number} className="bg-white p-6 space-y-2.5">
                  <p className="font-mono text-xs text-neutral-500 tabular-nums">{step.number}</p>
                  <h3 className="font-serif text-lg font-medium text-neutral-950">{step.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{step.summary}</p>
                </div>
              ))}
              <div className="bg-neutral-950 text-white p-6 flex flex-col justify-between gap-4">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Every plot starts with realistic site data, lab soil values, and local rainfall
                  records.
                </p>
                <a
                  href={telUrl}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white underline underline-offset-4 hover:text-neutral-300 tabular-nums"
                >
                  <Phone className="w-4 h-4 stroke-[1.75]" />
                  <span>{settings.phone}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10 Capabilities */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mb-2">
                Scope of Work
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-neutral-950">
                What our barren land planning covers.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {BARREN_LAND_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className="border-t border-neutral-300 pt-5 flex items-start gap-4"
                >
                  <span className="font-mono text-xs text-neutral-500 tabular-nums pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-medium text-neutral-950">{cap.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{cap.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Request Land Assessment Form */}
      <section id="land-assessment-form" className="bg-white scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Reveal>
            <div className="bg-white border border-neutral-200 p-6 sm:p-10 space-y-6">
              <div className="space-y-2 border-b border-neutral-200 pb-5">
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                  Direct Intake · Sends to WhatsApp ({settings.phone})
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-950">
                  Request Land Assessment
                </h2>
                <p className="text-sm text-neutral-600">
                  Submitting saves your request locally and redirects directly to WhatsApp with
                  your land details ready to send.
                </p>
              </div>

              {submittedMessage && (
                <div className="border border-neutral-950 bg-neutral-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3 text-sm text-neutral-900">
                    <CheckCircle2 className="w-5 h-5 stroke-[1.75] shrink-0 mt-0.5 text-neutral-950" />
                    <div>
                      <p className="font-medium">Request recorded and ready for WhatsApp.</p>
                      <p className="text-neutral-600 text-xs mt-0.5">
                        If WhatsApp did not open automatically, click the button to send now.
                      </p>
                    </div>
                  </div>
                  <a
                    href={formatWhatsAppUrl(settings.whatsapp, submittedMessage) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}

              {error && (
                <p className="text-sm text-neutral-950 border border-neutral-950 bg-neutral-100 p-3">
                  {error}
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Owner / Farmer Name *</span>
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                      placeholder="Full name"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Mobile Number *</span>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950 tabular-nums"
                      placeholder="10-digit mobile number"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Email Address</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                      placeholder="Optional"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Land Area (Acres) *</span>
                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={landAreaAcres}
                      onChange={(e) => setLandAreaAcres(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950 tabular-nums"
                      placeholder="e.g. 5"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">State</span>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">District *</span>
                    <input
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                      placeholder="District name"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Village / Mandal</span>
                    <input
                      type="text"
                      value={village}
                      onChange={(e) => setVillage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                      placeholder="Optional"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-neutral-700">Current Land Condition</span>
                    <select
                      value={currentCondition}
                      onChange={(e) => setCurrentCondition(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                    >
                      <option>Fallow / Unused Dryland</option>
                      <option>Stony / Scrub Land</option>
                      <option>Saline / Alkaline Affected</option>
                      <option>Undulating / Eroded Plot</option>
                      <option>Underutilized Existing Farm</option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-neutral-700">Water Availability</span>
                  <select
                    value={waterSource}
                    onChange={(e) => setWaterSource(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                  >
                    {WATER_OPTIONS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-neutral-700">Additional Notes</span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950 resize-y"
                    placeholder="Road access, electricity availability, past crops, or soil test status..."
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                    <span>Submit &amp; Open WhatsApp</span>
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
      </section>
    </div>
  );
}
