import { useEffect, useState } from 'react';
import {
  BadgePercent,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
} from 'lucide-react';
import DemoBanner from '../../components/common/DemoBanner';
import { TRENDZONE_DATA } from '../../data/demosData';
import { buildDemoEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * TrendZone — Bold crisp-white, electric cobalt & coral fashion retail storefront (DEMO CONCEPT).
 */
export default function TrendZoneDemo() {
  const [activeCat, setActiveCat] = useState('All');
  const [enquiryBag, setEnquiryBag] = useState([]);

  useEffect(() => {
    document.title = 'TrendZone Retail Store (Demo Concept) | WebForge Studio';
  }, []);

  const filteredProducts =
    activeCat === 'All'
      ? TRENDZONE_DATA.products
      : TRENDZONE_DATA.products.filter((p) => p.category === activeCat);

  const toggleBag = (product) => {
    setEnquiryBag((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  const bagWaUrl = buildWhatsAppUrl(
    TRENDZONE_DATA.whatsappNumber,
    enquiryBag.length > 0
      ? `Hello ${TRENDZONE_DATA.brandName}! Please check in-store size & stock availability for:\n` +
          enquiryBag.map((p) => `- ${p.name} (${p.price})`).join('\n')
      : buildDemoEnquiryMessage(TRENDZONE_DATA.brandName, 'new arrivals and seasonal store offers')
  );

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-[44px]">
      <DemoBanner currentId="trendzone" />

      {/* Promo Strip */}
      <div className="bg-zinc-950 text-white text-[11px] font-bold tracking-wider uppercase py-2 px-4 text-center">
        SEASONAL DROP LIVE • USE CODE <span className="text-rose-400">FESTIVE20</span> IN-STORE • DEMO CONCEPT
      </div>

      {/* Crisp Retail Header */}
      <header className="sticky top-[44px] z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#tz-home" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <Store size={19} />
            </span>
            <span className="font-agency-display font-bold text-xl tracking-tight">
              TREND<span className="text-blue-600">ZONE</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-600">
            <a href="#tz-offers" className="hover:text-blue-600">Offers</a>
            <a href="#tz-products" className="hover:text-blue-600">Featured Products</a>
            <a href="#tz-brands" className="hover:text-blue-600">Brands</a>
            <a href="#tz-contact" className="hover:text-blue-600">Visit Store</a>
          </nav>

          <a
            href={bagWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 hover:bg-blue-600 text-white px-4 py-2 text-xs font-bold transition-colors"
          >
            <ShoppingBag size={14} />
            Enquiry Bag ({enquiryBag.length})
          </a>
        </div>
      </header>

      {/* Editorial Lookbook Hero */}
      <section id="tz-home" className="py-12 lg:py-18 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 text-rose-700 px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={13} />
              Urban Apparel & Sneakers • Demo Concept
            </span>

            <h1 className="font-agency-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.04] tracking-tight text-zinc-950">
              Fresh Streetwear, Sneakers & Everyday Style Under One Roof.
            </h1>

            <p className="text-base text-zinc-600 leading-relaxed max-w-lg">
              Explore curated fashion labels, weekend footwear drops, and lifestyle accessories.
              Shortlist items into your Enquiry Bag and confirm sizes on WhatsApp before stepping in.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#tz-products"
                className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 text-sm font-bold shadow-lg shadow-blue-600/20"
              >
                Shop Featured Drops
              </a>
              <a
                href="#tz-offers"
                className="rounded-full bg-white border border-zinc-300 hover:border-zinc-950 text-zinc-900 px-7 py-3.5 text-sm font-bold"
              >
                View Store Offers
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={TRENDZONE_DATA.heroImage}
                alt="TrendZone sneaker display shelves"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg mt-6">
              <img
                src={TRENDZONE_DATA.rackImage}
                alt="TrendZone curated apparel rack"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offers Banner */}
      <section id="tz-offers" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-5">
          {TRENDZONE_DATA.offers.map((offer, i) => (
            <div
              key={offer.code}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between text-white ${
                i === 0
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700'
                  : 'bg-gradient-to-r from-rose-500 to-orange-500'
              }`}
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
                  <BadgePercent size={13} />
                  Code: {offer.code}
                </span>
                <h2 className="mt-3 font-agency-display text-2xl font-bold">{offer.title}</h2>
                <p className="mt-1 text-sm text-white/90">{offer.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories & Featured Products */}
      <section id="tz-products" className="py-14 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Lookbook & Catalogue (Sample Prices)
              </span>
              <h2 className="mt-1 font-agency-display text-3xl sm:text-4xl font-bold">
                Featured Products
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TRENDZONE_DATA.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    activeCat === cat
                      ? 'bg-zinc-950 text-white'
                      : 'bg-white border border-zinc-300 text-zinc-700 hover:border-blue-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const inBag = enquiryBag.some((p) => p.id === product.id);
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="relative h-60 overflow-hidden bg-zinc-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-rose-600 text-white px-3 py-1 text-[11px] font-bold">
                      {product.tag}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                        {product.category}
                      </span>
                      <h3 className="mt-1 font-bold text-base text-zinc-950">{product.name}</h3>
                    </div>

                    <div className="mt-4 pt-4 border-t border-zinc-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-lg font-extrabold text-zinc-950">{product.price}</span>
                        <span className="ml-2 text-xs text-zinc-400 line-through">
                          {product.originalPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBag(product)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                          inBag
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-950 hover:bg-blue-600 text-white'
                        }`}
                      >
                        {inBag ? <Check size={13} /> : <Tag size={13} />}
                        {inBag ? 'Added' : 'Enquire'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Showcase */}
      <section id="tz-brands" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-6">
            Curated Multi-Brand Showcase (Sample Demo Labels)
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {TRENDZONE_DATA.featuredBrands.map((brand) => (
              <span
                key={brand}
                className="px-6 py-3 rounded-xl border border-zinc-200 bg-zinc-50 font-agency-display font-bold text-sm tracking-wider text-zinc-800"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Store Contact */}
      <section id="tz-contact" className="py-14 bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-agency-display text-3xl font-bold">Visit TrendZone Flagship Store</h2>
            <p className="text-sm text-zinc-300 flex items-center gap-2">
              <MapPin size={15} className="text-blue-400" />
              {TRENDZONE_DATA.address}
            </p>
            <p className="text-sm text-zinc-300 flex items-center gap-2">
              <Phone size={15} className="text-blue-400" />
              {TRENDZONE_DATA.phoneDisplay} • {TRENDZONE_DATA.hours}
            </p>
          </div>

          <a
            href={bagWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 text-sm font-bold"
          >
            <MessageCircle size={17} />
            Send Bag / Stock Enquiry on WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-black text-zinc-500 py-5 px-4 text-center text-xs">
        {TRENDZONE_DATA.brandName} — Fictional Retail Shop Demo Concept by WEBFORGE STUDIO.
      </footer>
    </div>
  );
}
