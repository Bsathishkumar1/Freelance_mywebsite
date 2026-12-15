import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Clock,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import DemoBanner from '../../components/common/DemoBanner';
import { MEDICARE_DATA } from '../../data/demosData';
import { buildDemoEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * MediCare Pharmacy — Clinical light-mode pharmacy & wellness storefront (DEMO CONCEPT).
 */
export default function MediCareDemo() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'MediCare Pharmacy (Demo Concept) | WebForge Studio';
  }, []);

  const categoryTitles = ['All', ...MEDICARE_DATA.categories.map((c) => c.title)];

  const filteredProducts = MEDICARE_DATA.products.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const storeWaUrl = buildWhatsAppUrl(
    MEDICARE_DATA.whatsappNumber,
    buildDemoEnquiryMessage(MEDICARE_DATA.brandName, 'product availability and store timings')
  );

  return (
    <div className="min-h-screen bg-[#f4f9f8] text-slate-900 pt-[44px]">
      <DemoBanner currentId="medicare-pharmacy" />

      {/* Clinical Top Navbar */}
      <header className="sticky top-[44px] z-40 bg-white/95 backdrop-blur-md border-b border-teal-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 py-3">
          <a href="#mc-home" className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
              <HeartPulse size={22} />
            </span>
            <div>
              <span className="font-bold text-lg text-slate-900 block leading-none">
                MediCare <span className="text-teal-600">Pharmacy</span>
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Trusted Wellness Store • Demo Concept
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#mc-categories" className="hover:text-teal-700">Categories</a>
            <a href="#mc-catalogue" className="hover:text-teal-700">Product Catalogue</a>
            <a href="#mc-store" className="hover:text-teal-700">Store Info & Hours</a>
          </nav>

          <a
            href={storeWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 text-xs sm:text-sm font-bold shadow-md shadow-teal-600/20 transition-colors"
          >
            <MessageCircle size={16} />
            WhatsApp Store Desk
          </a>
        </div>
      </header>

      {/* Safety Notice Bar */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-amber-900">
          <AlertCircle size={15} className="text-amber-600 shrink-0" />
          <span>{MEDICARE_DATA.safetyNotice}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section id="mc-home" className="py-12 lg:py-20 bg-gradient-to-br from-white via-teal-50/60 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 text-teal-800 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={14} />
              Licensed Retail Pharmacy Showcase • Demo Concept
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              Everyday Healthcare, Wellness & Diagnostics Close to Home.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Explore over-the-counter wellness supplements, first-aid essentials, baby care, and
              home diagnostic devices. Check product availability directly with our store counter
              before you visit.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#mc-catalogue"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-6 py-3.5 text-sm font-bold shadow-lg shadow-teal-600/20"
              >
                <Pill size={17} />
                Browse Product Catalogue
              </a>
              <a
                href={storeWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white border border-teal-200 hover:border-teal-400 text-teal-800 px-6 py-3.5 text-sm font-bold"
              >
                <MessageCircle size={17} />
                Enquire on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-teal-100">
              <div>
                <p className="font-extrabold text-xl text-teal-700">100%</p>
                <p className="text-xs text-slate-500">Authentic Wellness Stock</p>
              </div>
              <div>
                <p className="font-extrabold text-xl text-teal-700">8 AM – 10:30 PM</p>
                <p className="text-xs text-slate-500">Extended Store Hours</p>
              </div>
              <div>
                <p className="font-extrabold text-xl text-teal-700">Quick</p>
                <p className="text-xs text-slate-500">WhatsApp Availability Check</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-teal-100 bg-white p-2 sm:col-span-2">
              <img
                src={MEDICARE_DATA.wellnessImage}
                alt="Vitamins and daily wellness showcase"
                className="w-full h-64 sm:h-72 object-cover rounded-2xl"
              />
            </div>
            <div className="rounded-2xl bg-white border border-teal-100 p-5 shadow-sm flex items-start gap-3">
              <Stethoscope className="text-teal-600 shrink-0 mt-0.5" size={20} />
              <div>
                <h2 className="font-bold text-sm text-slate-900">Home Diagnostic Devices</h2>
                <p className="text-xs text-slate-500 mt-1">
                  BP monitors, thermometers & oximeters ready in stock.
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-teal-700 text-white p-5 shadow-sm flex items-start gap-3">
              <Sparkles className="text-teal-200 shrink-0 mt-0.5" size={20} />
              <div>
                <h2 className="font-bold text-sm">In-Store Pharmacist Desk</h2>
                <p className="text-xs text-teal-100 mt-1">
                  Visit counter with valid prescription for prescription-only items.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medicine & Healthcare Categories */}
      <section id="mc-categories" className="py-16 bg-white border-y border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Departments
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Medicine & Healthcare Categories
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select any category below to filter our sample over-the-counter catalogue.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MEDICARE_DATA.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.title);
                  document.getElementById('mc-catalogue')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-left rounded-2xl border border-slate-200 hover:border-teal-400 bg-slate-50/70 hover:bg-teal-50/50 p-6 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-teal-700 bg-teal-100 px-2.5 py-1 rounded-full">
                    {cat.count}
                  </span>
                  <span className="text-xs font-semibold text-teal-600 group-hover:underline">
                    View Items →
                  </span>
                </div>
                <h3 className="font-bold text-lg text-slate-900">{cat.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{cat.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Catalogue */}
      <section id="mc-catalogue" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Sample OTC & Wellness Catalogue
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                Featured Healthcare Products
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sample products..."
                className="w-full rounded-xl bg-white border border-slate-200 pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categoryTitles.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-teal-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-teal-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const prodWaUrl = buildWhatsAppUrl(
                MEDICARE_DATA.whatsappNumber,
                buildDemoEnquiryMessage(
                  MEDICARE_DATA.brandName,
                  `availability of ${product.name} (${product.price})`
                )
              );
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative h-44 bg-teal-50">
                    <img
                      src={MEDICARE_DATA.heroImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 text-teal-800 px-3 py-1 text-[11px] font-bold shadow-sm">
                      {product.badge}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                      {product.category}
                    </span>
                    <h3 className="mt-1 font-bold text-base text-slate-900">{product.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">{product.unit}</p>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xl font-extrabold text-slate-900">{product.price}</span>
                      <a
                        href={prodWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 hover:bg-teal-600 text-teal-800 hover:text-white px-3.5 py-2 text-xs font-bold transition-colors"
                      >
                        <MessageCircle size={14} />
                        Check Stock
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Store Information & Opening Hours */}
      <section id="mc-store" className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <Clock className="text-teal-400 mb-3" size={24} />
            <h3 className="font-bold text-lg">Opening Hours</h3>
            <p className="text-sm text-slate-300 mt-2">{MEDICARE_DATA.hours.weekdays}</p>
            <p className="text-sm text-slate-300 mt-1">{MEDICARE_DATA.hours.sunday}</p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <MapPin className="text-teal-400 mb-3" size={24} />
            <h3 className="font-bold text-lg">Store Location</h3>
            <p className="text-sm text-slate-300 mt-2">{MEDICARE_DATA.address}</p>
          </div>

          <div className="rounded-2xl bg-teal-700 p-6">
            <Phone className="text-teal-100 mb-3" size={24} />
            <h3 className="font-bold text-lg">Direct Store Contact</h3>
            <p className="text-sm text-teal-100 mt-2">{MEDICARE_DATA.phoneDisplay}</p>
            <a
              href={storeWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white text-teal-900 px-4 py-2 text-xs font-bold"
            >
              <MessageCircle size={14} />
              WhatsApp Store Counter
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400 py-6 px-4 text-center text-xs">
        {MEDICARE_DATA.brandName} — Fictional Medical Store Demo Concept designed by WEBFORGE STUDIO.
      </footer>
    </div>
  );
}
