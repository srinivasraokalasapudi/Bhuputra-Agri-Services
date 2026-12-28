import { useState, type FormEvent } from 'react';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Download,
  AlertCircle,
} from 'lucide-react';
import type {
  BuyerEnquiry,
  CropListing,
  CustomerEnquiry,
  LandAssessmentRequest,
  NewsArticle,
  NewsCategory,
  ServiceItem,
  SiteSettings,
} from '../types';
import { NEWS_CATEGORIES } from '../lib/data';
import { buildId, getAdminPasscode, setAdminPasscode } from '../lib/storage';

interface AdminPageProps {
  news: NewsArticle[];
  services: ServiceItem[];
  listings: CropListing[];
  enquiries: CustomerEnquiry[];
  assessments: LandAssessmentRequest[];
  buyerEnquiries: BuyerEnquiry[];
  settings: SiteSettings;
  onUpdateNews: (items: NewsArticle[]) => void;
  onUpdateServices: (items: ServiceItem[]) => void;
  onUpdateListings: (items: CropListing[]) => void;
  onUpdateEnquiries: (items: CustomerEnquiry[]) => void;
  onUpdateAssessments: (items: LandAssessmentRequest[]) => void;
  onUpdateBuyerEnquiries: (items: BuyerEnquiry[]) => void;
  onUpdateSettings: (settings: SiteSettings) => void;
}

type AdminTab =
  | 'overview'
  | 'news'
  | 'services'
  | 'listings'
  | 'enquiries'
  | 'assessments'
  | 'buyers'
  | 'settings';

export function AdminPage({
  news,
  services,
  listings,
  enquiries,
  assessments,
  buyerEnquiries,
  settings,
  onUpdateNews,
  onUpdateServices,
  onUpdateListings,
  onUpdateEnquiries,
  onUpdateAssessments,
  onUpdateBuyerEnquiries,
  onUpdateSettings,
}: AdminPageProps) {
  const existingPass = getAdminPasscode();
  const [authenticated, setAuthenticated] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<AdminTab>('overview');

  // Add news form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] =
    useState<Exclude<NewsCategory, 'All'>>('Latest Agriculture News');
  const [newsSource, setNewsSource] = useState('Bhuputra Editorial');
  const [newsUrl, setNewsUrl] = useState('');
  const [newsSummary, setNewsSummary] = useState('');

  // Editable settings draft
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleAuth = (e: FormEvent) => {
    e.preventDefault();
    if (!passInput.trim() || passInput.trim().length < 4) {
      setAuthError('Enter a passcode of at least 4 characters.');
      return;
    }
    if (!existingPass) {
      setAdminPasscode(passInput.trim());
      setAuthenticated(true);
      setAuthError(null);
      return;
    }
    if (passInput.trim() === existingPass) {
      setAuthenticated(true);
      setAuthError(null);
    } else {
      setAuthError('Incorrect passcode for this browser session.');
    }
  };

  const handleAddNews = (e: FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsSummary.trim()) return;
    const item: NewsArticle = {
      id: buildId('news'),
      title: newsTitle.trim(),
      category: newsCategory,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      source: newsSource.trim() || 'Bhuputra Agri Services',
      summary: newsSummary.trim(),
      url: newsUrl.trim() || undefined,
      imageKey: 'farmerAdvisory',
      publishedByAdmin: true,
    };
    onUpdateNews([item, ...news]);
    setNewsTitle('');
    setNewsUrl('');
    setNewsSummary('');
  };

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings,
      services,
      news,
      listings,
      enquiries,
      assessments,
      buyerEnquiries,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhuputra-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="page-enter bg-neutral-50 min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white border border-neutral-200 p-8 space-y-6">
          <div className="space-y-2">
            <Lock className="w-6 h-6 stroke-[1.5] text-neutral-950" />
            <h1 className="font-serif text-2xl font-medium text-neutral-950">Admin Console</h1>
            <p className="text-xs text-neutral-600 leading-relaxed">
              {existingPass
                ? 'Enter the local passcode configured for this browser.'
                : 'Create a local passcode (4+ chars) to unlock content management in this browser.'}
            </p>
          </div>

          <div className="border border-neutral-200 bg-neutral-50 p-3.5 flex items-start gap-2.5 text-xs text-neutral-700">
            <AlertCircle className="w-4 h-4 stroke-[1.5] shrink-0 mt-0.5" />
            <p>
              Because cloud database setup was skipped, all records are saved locally in browser
              storage. Connect server-side auth and a database before multi-user production use.
            </p>
          </div>

          {authError && (
            <p className="text-xs border border-neutral-950 bg-neutral-100 p-2.5 text-neutral-950">
              {authError}
            </p>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-neutral-700">
                {existingPass ? 'Admin Passcode' : 'Set Local Admin Passcode'}
              </span>
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                placeholder="Enter passcode"
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
            >
              {existingPass ? 'Sign In' : 'Set Passcode & Enter'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; count?: number }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'enquiries', label: 'Enquiries', count: enquiries.length },
    { id: 'assessments', label: 'Land Requests', count: assessments.length },
    { id: 'listings', label: 'Crop Listings', count: listings.length },
    { id: 'buyers', label: 'Buyer Enquiries', count: buyerEnquiries.length },
    { id: 'news', label: 'News & Portals', count: news.length },
    { id: 'services', label: 'Services', count: services.length },
    { id: 'settings', label: 'Site Settings' },
  ];

  return (
    <div className="page-enter bg-neutral-50 min-h-[80vh]">
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              Administration · Browser-Local Storage Mode
            </p>
            <h1 className="font-serif text-3xl font-medium text-neutral-950 mt-1">
              {settings.companyName} Console
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-neutral-300 text-neutral-900 hover:border-neutral-950"
            >
              <Download className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthenticated(false)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-neutral-950 text-white hover:bg-neutral-800"
            >
              <LogOut className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex items-center gap-1 min-w-max pb-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-neutral-950 text-white border-neutral-950'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-950'
                }`}
              >
                {t.label}
                {typeof t.count === 'number' ? ` (${t.count})` : ''}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
              {[
                { label: 'Customer Enquiries', value: enquiries.length },
                { label: 'Land Assessment Requests', value: assessments.length },
                { label: 'Farmer Crop Listings', value: listings.length },
                { label: 'Buyer Enquiries', value: buyerEnquiries.length },
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-6">
                  <p className="text-xs text-neutral-500">{stat.label}</p>
                  <p className="font-mono text-3xl text-neutral-950 tabular-nums mt-2">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-white border border-neutral-200 p-6 text-sm text-neutral-700 leading-relaxed">
              This console persists changes in your browser&apos;s local storage so every workflow
              functions immediately without fake data. Use Export JSON to back up records anytime.
            </div>
          </div>
        )}

        {tab === 'enquiries' && (
          <div className="bg-white border border-neutral-200 overflow-x-auto">
            {enquiries.length === 0 ? (
              <p className="p-8 text-sm text-neutral-600">No customer enquiries submitted yet.</p>
            ) : (
              <table className="w-full text-left text-sm min-w-[700px]">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="py-3 px-4 font-medium">Name</th>
                    <th className="py-3 px-4 font-medium">Mobile</th>
                    <th className="py-3 px-4 font-medium">Service</th>
                    <th className="py-3 px-4 font-medium">Message</th>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {enquiries.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4 font-medium text-neutral-950">{item.fullName}</td>
                      <td className="py-3 px-4 font-mono tabular-nums">{item.mobile}</td>
                      <td className="py-3 px-4">{item.serviceRequired}</td>
                      <td className="py-3 px-4 max-w-xs text-neutral-600">{item.message}</td>
                      <td className="py-3 px-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            onUpdateEnquiries(
                              enquiries.map((x) =>
                                x.id === item.id
                                  ? { ...x, status: e.target.value as CustomerEnquiry['status'] }
                                  : x,
                              ),
                            )
                          }
                          className="text-xs border border-neutral-300 px-2 py-1 bg-white"
                        >
                          <option>New</option>
                          <option>In Review</option>
                          <option>Contacted</option>
                          <option>Closed</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onUpdateEnquiries(enquiries.filter((x) => x.id !== item.id))}
                          className="p-1.5 text-neutral-500 hover:text-neutral-950"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'assessments' && (
          <div className="bg-white border border-neutral-200 overflow-x-auto">
            {assessments.length === 0 ? (
              <p className="p-8 text-sm text-neutral-600">No land assessment requests submitted yet.</p>
            ) : (
              <table className="w-full text-left text-sm min-w-[760px]">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="py-3 px-4 font-medium">Owner</th>
                    <th className="py-3 px-4 font-medium">Location</th>
                    <th className="py-3 px-4 font-medium">Acres</th>
                    <th className="py-3 px-4 font-medium">Condition / Water</th>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {assessments.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4">
                        <p className="font-medium text-neutral-950">{item.ownerName}</p>
                        <p className="text-xs font-mono text-neutral-500">{item.mobile}</p>
                      </td>
                      <td className="py-3 px-4">
                        {item.village ? `${item.village}, ` : ''}
                        {item.district}, {item.state}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums">{item.landAreaAcres}</td>
                      <td className="py-3 px-4 text-xs text-neutral-600">
                        {item.currentCondition} · {item.waterSource}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            onUpdateAssessments(
                              assessments.map((x) =>
                                x.id === item.id
                                  ? {
                                      ...x,
                                      status: e.target.value as LandAssessmentRequest['status'],
                                    }
                                  : x,
                              ),
                            )
                          }
                          className="text-xs border border-neutral-300 px-2 py-1 bg-white"
                        >
                          <option>New</option>
                          <option>Scheduled</option>
                          <option>Completed</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateAssessments(assessments.filter((x) => x.id !== item.id))
                          }
                          className="p-1.5 text-neutral-500 hover:text-neutral-950"
                          aria-label="Delete assessment request"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'listings' && (
          <div className="bg-white border border-neutral-200 overflow-x-auto">
            {listings.length === 0 ? (
              <p className="p-8 text-sm text-neutral-600">No farmer crop listings submitted yet.</p>
            ) : (
              <table className="w-full text-left text-sm min-w-[700px]">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="py-3 px-4 font-medium">Crop</th>
                    <th className="py-3 px-4 font-medium">Qty</th>
                    <th className="py-3 px-4 font-medium">Seller / Phone</th>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {listings.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4 font-medium text-neutral-950">
                        {item.cropName} ({item.variety})
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="py-3 px-4 text-xs">
                        {item.farmerName} · {item.phone}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            onUpdateListings(
                              listings.map((x) =>
                                x.id === item.id
                                  ? { ...x, status: e.target.value as CropListing['status'] }
                                  : x,
                              ),
                            )
                          }
                          className="text-xs border border-neutral-300 px-2 py-1 bg-white"
                        >
                          <option>Active</option>
                          <option>Pending Review</option>
                          <option>Sold</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onUpdateListings(listings.filter((x) => x.id !== item.id))}
                          className="p-1.5 text-neutral-500 hover:text-neutral-950"
                          aria-label="Delete listing"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'buyers' && (
          <div className="bg-white border border-neutral-200 overflow-x-auto">
            {buyerEnquiries.length === 0 ? (
              <p className="p-8 text-sm text-neutral-600">No buyer enquiries submitted yet.</p>
            ) : (
              <table className="w-full text-left text-sm min-w-[650px]">
                <thead className="bg-neutral-50 border-b border-neutral-200 text-xs uppercase tracking-wider text-neutral-600">
                  <tr>
                    <th className="py-3 px-4 font-medium">Buyer</th>
                    <th className="py-3 px-4 font-medium">Crop</th>
                    <th className="py-3 px-4 font-medium">Quantity Needed</th>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {buyerEnquiries.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 px-4">
                        <p className="font-medium text-neutral-950">{item.buyerName}</p>
                        <p className="text-xs font-mono text-neutral-500">{item.mobile}</p>
                      </td>
                      <td className="py-3 px-4">{item.cropName}</td>
                      <td className="py-3 px-4">{item.quantityNeeded || '—'}</td>
                      <td className="py-3 px-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            onUpdateBuyerEnquiries(
                              buyerEnquiries.map((x) =>
                                x.id === item.id
                                  ? { ...x, status: e.target.value as BuyerEnquiry['status'] }
                                  : x,
                              ),
                            )
                          }
                          className="text-xs border border-neutral-300 px-2 py-1 bg-white"
                        >
                          <option>New</option>
                          <option>Forwarded</option>
                          <option>Closed</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateBuyerEnquiries(buyerEnquiries.filter((x) => x.id !== item.id))
                          }
                          className="p-1.5 text-neutral-500 hover:text-neutral-950"
                          aria-label="Delete buyer enquiry"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'news' && (
          <div className="space-y-8">
            <form
              onSubmit={handleAddNews}
              className="bg-white border border-neutral-200 p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-medium text-neutral-950">
                Publish Agriculture Bulletin / Link
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder="Headline *"
                  className="px-3.5 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
                <select
                  value={newsCategory}
                  onChange={(e) =>
                    setNewsCategory(e.target.value as Exclude<NewsCategory, 'All'>)
                  }
                  className="px-3.5 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-neutral-950"
                >
                  {NEWS_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  value={newsSource}
                  onChange={(e) => setNewsSource(e.target.value)}
                  placeholder="Source name"
                  className="px-3.5 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
                <input
                  type="url"
                  value={newsUrl}
                  onChange={(e) => setNewsUrl(e.target.value)}
                  placeholder="Official URL (optional)"
                  className="px-3.5 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
              </div>
              <textarea
                required
                rows={3}
                value={newsSummary}
                onChange={(e) => setNewsSummary(e.target.value)}
                placeholder="Verified summary or bulletin text *"
                className="w-full px-3.5 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800"
              >
                <Plus className="w-4 h-4 stroke-[1.75]" />
                <span>Add News Entry</span>
              </button>
            </form>

            <div className="bg-white border border-neutral-200 divide-y divide-neutral-200">
              {news.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-neutral-500">
                      {item.category} · {item.source} · {item.date}
                    </p>
                    <p className="text-sm font-medium text-neutral-950">{item.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onUpdateNews(news.filter((x) => x.id !== item.id))}
                    className="p-1.5 text-neutral-500 hover:text-neutral-950 shrink-0"
                    aria-label="Delete news entry"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'services' && (
          <div className="bg-white border border-neutral-200 divide-y divide-neutral-200">
            {services.map((service) => (
              <div key={service.id} className="p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-serif text-lg font-medium text-neutral-950">{service.title}</p>
                  <span className="text-xs text-neutral-500">{service.category}</span>
                </div>
                <textarea
                  rows={2}
                  value={service.shortDescription}
                  onChange={(e) =>
                    onUpdateServices(
                      services.map((s) =>
                        s.id === service.id ? { ...s, shortDescription: e.target.value } : s,
                      ),
                    )
                  }
                  className="w-full px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
              </div>
            ))}
          </div>
        )}

        {tab === 'settings' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateSettings(settingsDraft);
              setSettingsSaved(true);
              window.setTimeout(() => setSettingsSaved(false), 3000);
            }}
            className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-4 max-w-3xl"
          >
            <h2 className="font-serif text-xl font-medium text-neutral-950 border-b border-neutral-200 pb-3">
              Update Contact &amp; Company Content
            </h2>
            {(
              [
                ['phone', 'Phone Number'],
                ['whatsapp', 'WhatsApp Number (include country code, e.g. 917396379891)'],
                ['instagram', 'Instagram Profile URL'],
                ['email', 'Email Address'],
                ['address', 'Office Address'],
                ['mapsNote', 'Google Maps Location Note'],
                ['tagline', 'Company Tagline'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="block space-y-1">
                <span className="text-xs font-medium text-neutral-700">{label}</span>
                <input
                  type="text"
                  value={settingsDraft[key]}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, [key]: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-neutral-950"
                />
              </label>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-medium bg-neutral-950 text-white hover:bg-neutral-800"
              >
                Save Changes
              </button>
              {settingsSaved && (
                <span className="text-xs font-medium text-neutral-700">Saved locally.</span>
              )}
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
