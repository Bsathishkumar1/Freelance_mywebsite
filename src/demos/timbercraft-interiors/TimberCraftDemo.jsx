import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Hammer,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Send,
  ShieldCheck,
} from 'lucide-react';
import DemoBanner from '../../components/common/DemoBanner';
import { TIMBERCRAFT_DATA } from '../../data/demosData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * TimberCraft Interiors — Warm artisanal woodworking, furniture, doors & timber showroom (DEMO CONCEPT).
 */
export default function TimberCraftDemo() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    requirementType: 'Wooden Furniture',
    woodPreference: 'Seasoned Burma / Indian Teak',
    dimensions: '',
  });
  const [quoteError, setQuoteError] = useState('');
  const [quoteReadyUrl, setQuoteReadyUrl] = useState('');

  useEffect(() => {
    document.title = 'TimberCraft Interiors (Demo Concept) | WebForge Studio';
  }, []);

  const categories = ['All', ...TIMBERCRAFT_DATA.divisions.map((d) => d.title)];
  const visibleGallery =
    activeCategory === 'All'
      ? TIMBERCRAFT_DATA.gallery
      : TIMBERCRAFT_DATA.gallery.filter((g) => g.category === activeCategory);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.name.trim() || quoteForm.phone.replace(/[^\d]/g, '').length < 10) {
      setQuoteError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setQuoteError('');
    const msg = [
      `Hello ${TIMBERCRAFT_DATA.brandName}! I would like a custom quotation.`,
      `Name: ${quoteForm.name}`,
      `Phone: ${quoteForm.phone}`,
      `Category: ${quoteForm.requirementType}`,
      `Wood / Material: ${quoteForm.woodPreference}`,
      quoteForm.dimensions ? `Dimensions / Notes: ${quoteForm.dimensions}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(TIMBERCRAFT_DATA.whatsappNumber, msg);
    setQuoteReadyUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#faf5ec] text-[#2a1d17] pt-[44px]">
      <DemoBanner currentId="timbercraft-interiors" />

      {/* Warm Artisanal Header */}
      <header className="sticky top-[44px] z-40 bg-[#faf5ec]/95 backdrop-blur-md border-b border-amber-900/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
          <a href="#tc-home" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-[#5c2d16] text-amber-200 flex items-center justify-center">
              <Hammer size={20} />
            </span>
            <div>
              <span className="font-bistro font-bold text-xl tracking-tight text-[#2a1d17] block leading-none">
                TimberCraft
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-800 font-semibold">
                Wood & Furniture • Demo Concept
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#5b4338]">
            <a href="#tc-divisions" className="hover:text-[#9a3412]">Craft Divisions</a>
            <a href="#tc-gallery" className="hover:text-[#9a3412]">Product Gallery</a>
            <a href="#tc-quote" className="hover:text-[#9a3412]">Custom Quotation</a>
          </nav>

          <a
            href="#tc-quote"
            className="rounded-lg bg-[#7c2d12] hover:bg-[#9a3412] text-amber-50 px-4 py-2.5 text-xs sm:text-sm font-bold transition-colors"
          >
            Get Custom Quote
          </a>
        </div>
      </header>

      {/* Hero Split */}
      <section id="tc-home" className="py-14 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full bg-amber-900/10 border border-amber-900/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-900">
              Solid Teak • Doors & Windows • Plywood • Demo Concept
            </span>

            <h1 className="font-bistro text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-[#231712]">
              Timeless Timber Craftsmanship Built for Generations.
            </h1>

            <p className="text-base sm:text-lg text-[#5c473d] leading-relaxed">
              From hand-finished solid wood dining tables and carved teakwood main doors to marine
              grade plywood and bespoke home carpentry—explore quality timber crafted to order.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#tc-quote"
                className="inline-flex items-center gap-2 rounded-lg bg-[#7c2d12] hover:bg-[#9a3412] text-white px-6 py-3.5 text-sm font-bold shadow-lg shadow-amber-950/15"
              >
                <Ruler size={17} />
                Request Custom Quotation
              </a>
              <a
                href="#tc-gallery"
                className="inline-flex items-center gap-2 rounded-lg border border-amber-900/30 bg-white/70 hover:bg-white px-6 py-3.5 text-sm font-bold text-[#3e2723]"
              >
                Explore Product Gallery
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={TIMBERCRAFT_DATA.heroImage}
                alt="Handcrafted solid wood furniture"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src={TIMBERCRAFT_DATA.workshopImage}
                  alt="Artisan hand-planing seasoned timber"
                  className="w-full h-44 sm:h-52 object-cover"
                />
              </div>
              <div className="rounded-2xl bg-[#3e2723] text-amber-50 p-4">
                <p className="font-bistro text-lg font-bold">Kiln-Seasoned Timber</p>
                <p className="text-xs text-amber-200/80 mt-1">
                  Moisture-tested hardwood for zero warping across Indian seasons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Divisions */}
      <section id="tc-divisions" className="py-16 bg-[#f2eadc] border-y border-amber-900/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              What We Supply & Craft
            </span>
            <h2 className="mt-2 font-bistro text-3xl sm:text-4xl font-bold text-[#231712]">
              Complete Furniture, Doors & Timber Divisions
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIMBERCRAFT_DATA.divisions.map((div, idx) => (
              <div
                key={div.id}
                className="rounded-2xl bg-[#faf5ec] border border-amber-900/15 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-amber-700">0{idx + 1}</span>
                  <h3 className="mt-2 font-bistro text-2xl font-bold text-[#231712]">{div.title}</h3>
                  <p className="text-xs font-semibold text-amber-800 mt-1">{div.subtitle}</p>
                  <p className="mt-3 text-sm text-[#5c473d] leading-relaxed">{div.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory(div.title);
                    document.getElementById('tc-gallery')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-5 text-xs font-bold text-[#7c2d12] hover:underline text-left"
                >
                  Filter in Gallery →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section id="tc-gallery" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
                Sample Showroom Catalogue
              </span>
              <h2 className="mt-2 font-bistro text-3xl sm:text-4xl font-bold text-[#231712]">
                Product & Craft Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#7c2d12] text-white'
                      : 'bg-white border border-amber-900/20 text-[#5b4338] hover:border-amber-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleGallery.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-amber-900/15 overflow-hidden shadow-sm flex flex-col"
              >
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-bistro text-lg font-bold text-[#231712]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6d574d] mt-1">{item.spec}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-amber-900/10 text-sm font-bold text-[#7c2d12]">
                    {item.priceRange}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Quotation Enquiry */}
      <section id="tc-quote" className="py-16 bg-[#2a1d17] text-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <Layers size={14} />
              Bespoke Carpentry & Bulk Timber
            </span>
            <h2 className="font-bistro text-3xl sm:text-4xl font-bold">
              Request a Custom Quotation
            </h2>
            <p className="text-sm text-amber-100/80 leading-relaxed">
              Need custom main door dimensions, dining table sizing, or plywood sheet estimates for
              your contractor? Send your specs straight to our showroom WhatsApp desk.
            </p>

            <div className="space-y-3 pt-4 text-sm text-amber-100/90 border-t border-white/10">
              <p className="flex items-center gap-2.5">
                <MapPin size={16} className="text-amber-400 shrink-0" />
                {TIMBERCRAFT_DATA.address}
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={16} className="text-amber-400 shrink-0" />
                {TIMBERCRAFT_DATA.phoneDisplay}
              </p>
              <p className="flex items-center gap-2.5">
                <ShieldCheck size={16} className="text-amber-400 shrink-0" />
                {TIMBERCRAFT_DATA.hours}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleQuoteSubmit}
            className="lg:col-span-7 rounded-2xl bg-[#faf5ec] text-[#2a1d17] p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tc-name" className="block text-xs font-bold uppercase mb-1.5">
                  Your Name *
                </label>
                <input
                  id="tc-name"
                  type="text"
                  value={quoteForm.name}
                  onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-amber-900/25 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="tc-phone" className="block text-xs font-bold uppercase mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="tc-phone"
                  type="tel"
                  value={quoteForm.phone}
                  onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-lg border border-amber-900/25 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tc-type" className="block text-xs font-bold uppercase mb-1.5">
                  Product Category
                </label>
                <select
                  id="tc-type"
                  value={quoteForm.requirementType}
                  onChange={(e) => setQuoteForm({ ...quoteForm, requirementType: e.target.value })}
                  className="w-full rounded-lg border border-amber-900/25 bg-white px-3.5 py-2.5 text-sm"
                >
                  {TIMBERCRAFT_DATA.divisions.map((d) => (
                    <option key={d.id} value={d.title}>{d.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="tc-wood" className="block text-xs font-bold uppercase mb-1.5">
                  Timber / Grade Preference
                </label>
                <select
                  id="tc-wood"
                  value={quoteForm.woodPreference}
                  onChange={(e) => setQuoteForm({ ...quoteForm, woodPreference: e.target.value })}
                  className="w-full rounded-lg border border-amber-900/25 bg-white px-3.5 py-2.5 text-sm"
                >
                  <option>Seasoned Burma / Indian Teak</option>
                  <option>Sheesham / Rosewood</option>
                  <option>BWP 710 Marine Plywood</option>
                  <option>Sal Wood Door Frame</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="tc-dims" className="block text-xs font-bold uppercase mb-1.5">
                Dimensions & Notes
              </label>
              <textarea
                id="tc-dims"
                rows={3}
                value={quoteForm.dimensions}
                onChange={(e) => setQuoteForm({ ...quoteForm, dimensions: e.target.value })}
                placeholder="e.g. 7ft x 3.5ft main entrance door, or 6-seater dining table..."
                className="w-full rounded-lg border border-amber-900/25 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            {quoteError && <p className="text-xs font-semibold text-red-700">{quoteError}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#7c2d12] hover:bg-[#9a3412] text-white px-6 py-3.5 text-sm font-bold cursor-pointer"
            >
              <Send size={16} />
              Send Quotation Request on WhatsApp
            </button>

            {quoteReadyUrl && (
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 flex items-center justify-between text-xs text-emerald-900">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-700" />
                  WhatsApp quotation prepared!
                </span>
                <a href={quoteReadyUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                  Open WhatsApp
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-[#1b120e] text-amber-200/60 py-6 px-4 text-center text-xs">
        {TIMBERCRAFT_DATA.brandName} — Fictional Furniture & Timber Demo Concept designed by WEBFORGE STUDIO.
      </footer>
    </div>
  );
}
