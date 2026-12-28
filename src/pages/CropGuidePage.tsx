import { useState, type FormEvent } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import type { CropRecommendationResult } from '../types';
import {
  INDIAN_STATES,
  SEASONS,
  SOIL_TYPES,
  WATER_OPTIONS,
  getCropRecommendations,
} from '../lib/data';
import { Reveal } from '../components/Reveal';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface CropGuidePageProps {
  onEnquireSoil: (serviceTitle: string) => void;
}

export function CropGuidePage({ onEnquireSoil }: CropGuidePageProps) {
  const [state, setState] = useState('Telangana');
  const [district, setDistrict] = useState('');
  const [village, setVillage] = useState('');
  const [soilType, setSoilType] = useState(SOIL_TYPES[0]);
  const [landArea, setLandArea] = useState('2');
  const [waterAvailability, setWaterAvailability] = useState(WATER_OPTIONS[0]);
  const [season, setSeason] = useState(SEASONS[0]);
  const [results, setResults] = useState<CropRecommendationResult[] | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const recs = getCropRecommendations({ soilType, waterAvailability, season });
    setResults(recs);
  };

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                Soil-Based Crop Suggestions
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950">
                Match your soil and water profile to practical crops.
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                Enter your location, soil texture, acreage, irrigation source, and farming season
                to view preliminary crop options, growing periods, and water considerations.
              </p>
            </div>
            <div
              data-photo-card=""
              className="lg:col-span-5 group border border-neutral-200 overflow-hidden bg-neutral-100 aspect-[4/3]"
            >
              <ImageWithFallback
                imageKey="soilTesting"
                alt="Agronomist examining dark agricultural soil with a portable pH meter"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-5 bg-white border border-neutral-200 p-6 sm:p-8 space-y-4"
            >
              <h2 className="font-serif text-xl font-medium text-neutral-950 border-b border-neutral-200 pb-3">
                Plot Details
              </h2>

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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-neutral-700">District</span>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="e.g. Nalgonda"
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-neutral-700">Village</span>
                  <input
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Soil Type</span>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                >
                  {SOIL_TYPES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Land Area (Acres)</span>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={landArea}
                  onChange={(e) => setLandArea(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950 tabular-nums"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-neutral-700">Water Availability</span>
                <select
                  value={waterAvailability}
                  onChange={(e) => setWaterAvailability(e.target.value)}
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
                <span className="text-xs font-medium text-neutral-700">Farming Season</span>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                >
                  {SEASONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
              >
                <span>Generate Crop Suggestions</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
            </form>

            {/* Results Column */}
            <div className="lg:col-span-7 space-y-6">
              {!results ? (
                <div className="bg-white border border-neutral-200 p-8 sm:p-10 space-y-4">
                  <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                    Ready to Evaluate
                  </p>
                  <h2 className="font-serif text-2xl font-medium text-neutral-950">
                    Select your soil profile and click Generate Crop Suggestions.
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed max-w-xl">
                    Our rule-based agronomic matrix matches soil texture, water availability, and
                    season to commonly adopted Indian crop groups—including reclamation options for
                    saline or barren plots.
                  </p>
                </div>
              ) : (
                <Reveal>
                  <div className="space-y-4">
                    <div className="bg-white border border-neutral-200 p-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm text-neutral-800">
                        <span className="font-medium text-neutral-950">
                          {district ? `${district}, ` : ''}
                          {state}
                        </span>
                        {village ? ` (${village})` : ''} · {soilType} · {landArea} acres ·{' '}
                        {season}
                      </div>
                      <span className="text-xs text-neutral-500">
                        {results.length} indicative options
                      </span>
                    </div>

                    {results.map((crop) => (
                      <article
                        key={crop.name}
                        className="bg-white border border-neutral-200 p-6 sm:p-7 space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-3">
                          <h3 className="font-serif text-xl font-medium text-neutral-950">
                            {crop.name}
                          </h3>
                          <span className="font-mono text-xs text-neutral-600 tabular-nums">
                            {crop.duration}
                          </span>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <dt className="text-xs text-neutral-500 mb-0.5">Season Window</dt>
                            <dd className="text-neutral-900">{crop.season}</dd>
                          </div>
                          <div>
                            <dt className="text-xs text-neutral-500 mb-0.5">Irrigation Requirement</dt>
                            <dd className="text-neutral-900">{crop.waterNeed}</dd>
                          </div>
                          <div>
                            <dt className="text-xs text-neutral-500 mb-0.5">Soil Suitability</dt>
                            <dd className="text-neutral-700 leading-relaxed">{crop.soilSuitability}</dd>
                          </div>
                          <div>
                            <dt className="text-xs text-neutral-500 mb-0.5">Indicative Spacing</dt>
                            <dd className="text-neutral-700 leading-relaxed">{crop.spacingNote}</dd>
                          </div>
                        </dl>
                        <div className="bg-neutral-50 border border-neutral-200 p-4 text-sm text-neutral-700 leading-relaxed">
                          <span className="font-medium text-neutral-950">Cultivation note: </span>
                          {crop.cultivationTip}
                        </div>
                      </article>
                    ))}
                  </div>
                </Reveal>
              )}

              {/* Mandatory Validation Disclaimer */}
              <div className="border border-neutral-300 bg-white p-5 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 stroke-[1.5] shrink-0 mt-0.5 text-neutral-950" />
                <div className="space-y-2 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                  <p>
                    <strong className="font-medium text-neutral-950">Important disclaimer:</strong>{' '}
                    These crop suggestions are preliminary planning references only. Always validate
                    soil pH, salinity, micronutrients, local rainfall patterns, pest pressure, and
                    seed variety selection using an accredited soil test, your nearest Krishi Vigyan
                    Kendra (KVK), or qualified local agricultural officer before sowing.
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquireSoil('Soil Testing')}
                    className="text-xs font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
                  >
                    Enquire About Soil Testing Coordination
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
