import { useState, type FormEvent } from 'react';
import {
  Search,
  Plus,
  X,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import type { BuyerEnquiry, CropListing } from '../types';
import { INDIAN_STATES } from '../lib/data';
import { buildId, formatWhatsAppUrl } from '../lib/storage';
import { Reveal } from '../components/Reveal';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface CropMarketPageProps {
  listings: CropListing[];
  onAddListing: (listing: CropListing) => void;
  onAddBuyerEnquiry: (enquiry: BuyerEnquiry) => void;
}

export function CropMarketPage({
  listings,
  onAddListing,
  onAddBuyerEnquiry,
}: CropMarketPageProps) {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [enquiryListing, setEnquiryListing] = useState<CropListing | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Farmer listing form state
  const [cropName, setCropName] = useState('');
  const [variety, setVariety] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('Quintals');
  const [location, setLocation] = useState('');
  const [state, setState] = useState('Telangana');
  const [harvestDate, setHarvestDate] = useState('');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');

  // Buyer enquiry form state
  const [buyerName, setBuyerName] = useState('');
  const [company, setCompany] = useState('');
  const [buyerMobile, setBuyerMobile] = useState('');
  const [quantityNeeded, setQuantityNeeded] = useState('');
  const [buyerMessage, setBuyerMessage] = useState('');

  const activeListings = listings.filter((l) => l.status !== 'Sold');
  const filtered = activeListings.filter((item) => {
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.cropName.toLowerCase().includes(q) ||
      item.variety.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    const matchesState = stateFilter === 'All' || item.state === stateFilter;
    return matchesQuery && matchesState;
  });

  const handleListingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cropName.trim() || !quantity.trim() || !location.trim() || !farmerName.trim() || !phone.trim()) {
      return;
    }
    onAddListing({
      id: buildId('crop'),
      cropName: cropName.trim(),
      variety: variety.trim() || 'Standard',
      quantity: quantity.trim(),
      unit,
      location: location.trim(),
      state,
      harvestDate: harvestDate || 'Ready / Upon Enquiry',
      expectedPrice: expectedPrice.trim() || 'Open to negotiation',
      farmerName: farmerName.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim() || phone.trim(),
      notes: notes.trim(),
      status: 'Active',
      createdAt: new Date().toISOString(),
    });
    setCropName('');
    setVariety('');
    setQuantity('');
    setLocation('');
    setHarvestDate('');
    setExpectedPrice('');
    setFarmerName('');
    setPhone('');
    setWhatsapp('');
    setNotes('');
    setShowSubmitForm(false);
    setNotice('Your crop listing has been published locally in this browser and added to the Admin Console.');
  };

  const handleBuyerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!enquiryListing || !buyerName.trim() || !buyerMobile.trim()) return;
    onAddBuyerEnquiry({
      id: buildId('buy'),
      listingId: enquiryListing.id,
      cropName: enquiryListing.cropName,
      buyerName: buyerName.trim(),
      company: company.trim(),
      mobile: buyerMobile.trim(),
      quantityNeeded: quantityNeeded.trim(),
      message: buyerMessage.trim(),
      status: 'New',
      createdAt: new Date().toISOString(),
    });
    setBuyerName('');
    setCompany('');
    setBuyerMobile('');
    setQuantityNeeded('');
    setBuyerMessage('');
    setEnquiryListing(null);
    setNotice('Buyer enquiry saved locally and available inside the Admin Console.');
  };

  return (
    <div className="page-enter">
      <section className="border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                Crop Marketing Platform
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-neutral-950">
                Direct farmer crop listings without fabricated prices.
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                Farmers can list available harvests with quantity, location, harvest date, and
                WhatsApp contact. For official daily APMC mandi benchmark prices, visit{' '}
                <a
                  href="https://agmarknet.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-950 underline underline-offset-4 hover:text-neutral-600 inline-flex items-center gap-0.5"
                >
                  Agmarknet
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                </a>
                .
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitForm(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                >
                  <Plus className="w-4 h-4 stroke-[1.75]" />
                  <span>Submit Your Crop Listing</span>
                </button>
              </div>
            </div>
            <div
              data-photo-card=""
              className="lg:col-span-5 group border border-neutral-200 overflow-hidden bg-neutral-100 aspect-[4/3]"
            >
              <ImageWithFallback
                imageKey="cropMarketing"
                alt="Farmers displaying freshly harvested tomatoes and gourds in a wholesale market yard"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          {notice && (
            <div className="border border-neutral-950 bg-white p-4 flex items-center justify-between gap-4 text-sm text-neutral-900">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 stroke-[1.75] shrink-0" />
                <span>{notice}</span>
              </div>
              <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notice">
                <X className="w-4 h-4 stroke-[1.75]" />
              </button>
            </div>
          )}

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 stroke-[1.75] text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by crop name, variety, or village/district..."
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
              />
            </div>
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-4 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
            >
              <option value="All">All States</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-neutral-200 p-10 sm:p-14 text-center space-y-4">
              <h2 className="font-serif text-2xl font-medium text-neutral-950">
                No farmer crop listings submitted yet.
              </h2>
              <p className="text-sm text-neutral-600 max-w-lg mx-auto leading-relaxed">
                To keep this marketplace strictly truthful, we do not pre-populate fake buyers,
                invented farmers, or fabricated crop prices. Submit your first real listing to see
                it appear here immediately.
              </p>
              <button
                type="button"
                onClick={() => setShowSubmitForm(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
              >
                <Plus className="w-4 h-4 stroke-[1.75]" />
                <span>Add Crop Listing</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => {
                const waUrl = formatWhatsAppUrl(
                  item.whatsapp,
                  `Hello ${item.farmerName}, I saw your ${item.cropName} (${item.quantity} ${item.unit}) listing on Bhuputra Agri Services.`,
                );
                return (
                  <Reveal key={item.id}>
                    <article className="h-full bg-white border border-neutral-200 p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3 border-b border-neutral-100 pb-3">
                          <div>
                            <h3 className="font-serif text-xl font-medium text-neutral-950">
                              {item.cropName}
                            </h3>
                            <p className="text-xs text-neutral-500 mt-0.5">{item.variety}</p>
                          </div>
                          <span className="font-mono text-xs text-neutral-700 tabular-nums shrink-0">
                            {item.quantity} {item.unit}
                          </span>
                        </div>
                        <dl className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <dt className="text-neutral-500">Location</dt>
                            <dd className="text-neutral-900 font-medium mt-0.5">
                              {item.location}, {item.state}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-neutral-500">Harvest Date</dt>
                            <dd className="text-neutral-900 font-medium mt-0.5">
                              {item.harvestDate}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-neutral-500">Expected Price</dt>
                            <dd className="text-neutral-900 font-medium mt-0.5 tabular-nums">
                              {item.expectedPrice}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-neutral-500">Seller</dt>
                            <dd className="text-neutral-900 font-medium mt-0.5">
                              {item.farmerName}
                            </dd>
                          </div>
                        </dl>
                        {item.notes && (
                          <p className="text-xs text-neutral-600 leading-relaxed pt-1">
                            {item.notes}
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-neutral-100 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setEnquiryListing(item)}
                          className="flex-1 px-3 py-2 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors whitespace-nowrap"
                        >
                          Buyer Enquiry
                        </button>
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-neutral-300 text-neutral-950 hover:border-neutral-950 transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
                            <span>WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Submit Crop Listing Modal */}
      {showSubmitForm && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/65 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowSubmitForm(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-enter w-full max-w-2xl bg-white border border-neutral-200 p-6 sm:p-8 my-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <h2 className="font-serif text-2xl font-medium text-neutral-950">
                Submit Farmer Crop Listing
              </h2>
              <button
                type="button"
                onClick={() => setShowSubmitForm(false)}
                aria-label="Close listing form"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleListingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Crop Name *</span>
                  <input
                    required
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    placeholder="e.g. Groundnut, Tomato, Paddy"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Variety</span>
                  <input
                    value={variety}
                    onChange={(e) => setVariety(e.target.value)}
                    placeholder="e.g. Hybrid / Organic"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Available Quantity *</span>
                  <div className="flex gap-2">
                    <input
                      required
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950 tabular-nums"
                    />
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="px-2.5 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                    >
                      <option>Quintals</option>
                      <option>Kg</option>
                      <option>Tonnes</option>
                      <option>Bags</option>
                    </select>
                  </div>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Expected Price</span>
                  <input
                    value={expectedPrice}
                    onChange={(e) => setExpectedPrice(e.target.value)}
                    placeholder="e.g. Rs. 2,400 / quintal"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Village / District *</span>
                  <input
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">State</span>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st}>{st}</option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Harvest Date</span>
                  <input
                    type="date"
                    value={harvestDate}
                    onChange={(e) => setHarvestDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Farmer / Seller Name *</span>
                  <input
                    required
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Phone Number *</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950 tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">WhatsApp Number</span>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Same as phone if blank"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950 tabular-nums"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-neutral-700">Grading / Quality Notes</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  placeholder="Moisture level, packaging, transport access..."
                />
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitForm(false)}
                  className="px-4 py-2 text-sm border border-neutral-300 text-neutral-800 hover:border-neutral-950"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Buyer Enquiry Modal */}
      {enquiryListing && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEnquiryListing(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-enter w-full max-w-lg bg-white border border-neutral-200 p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-neutral-200 pb-4">
              <div>
                <p className="text-xs text-neutral-500">Buyer Enquiry</p>
                <h2 className="font-serif text-xl font-medium text-neutral-950">
                  {enquiryListing.cropName} ({enquiryListing.quantity} {enquiryListing.unit})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryListing(null)}
                aria-label="Close buyer enquiry"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleBuyerSubmit} className="space-y-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-neutral-700">Buyer Name *</span>
                <input
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-neutral-700">Company / Trader</span>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Mobile Number *</span>
                  <input
                    required
                    type="tel"
                    value={buyerMobile}
                    onChange={(e) => setBuyerMobile(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950 tabular-nums"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-medium text-neutral-700">Quantity Needed</span>
                  <input
                    value={quantityNeeded}
                    onChange={(e) => setQuantityNeeded(e.target.value)}
                    placeholder={`Up to ${enquiryListing.quantity} ${enquiryListing.unit}`}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-neutral-700">Message</span>
                <textarea
                  rows={2}
                  value={buyerMessage}
                  onChange={(e) => setBuyerMessage(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEnquiryListing(null)}
                  className="px-4 py-2 text-sm border border-neutral-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800"
                >
                  Send Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
