import { useEffect, useState } from 'react';
import {
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import DemoBanner from '../../components/common/DemoBanner';
import { URBANBITES_DATA } from '../../data/demosData';
import { buildDemoEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Urban Bites — Warm espresso, saffron & crimson restaurant and cafe website (DEMO CONCEPT).
 */
export default function UrbanBitesDemo() {
  const categoryKeys = Object.keys(URBANBITES_DATA.menuCategories);
  const [activeTab, setActiveTab] = useState(categoryKeys[0]);

  useEffect(() => {
    document.title = 'Urban Bites Restaurant & Cafe (Demo Concept) | WebForge Studio';
  }, []);

  const tableWaUrl = buildWhatsAppUrl(
    URBANBITES_DATA.whatsappNumber,
    buildDemoEnquiryMessage(URBANBITES_DATA.brandName, 'a table reservation or group dining booking')
  );

  return (
    <div className="min-h-screen bg-[#140d0a] text-amber-50 pt-[44px]">
      <DemoBanner currentId="urban-bites" />

      {/* Bistro Navigation */}
      <header className="sticky top-[44px] z-40 bg-[#140d0a]/92 backdrop-blur-md border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
          <a href="#ub-home" className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-red-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
              <UtensilsCrossed size={19} />
            </span>
            <div>
              <span className="font-bistro text-xl font-bold text-white block leading-none">
                Urban <span className="text-amber-400">Bites</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-200/70">
                Bistro & Cafe • Demo Concept
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-amber-100/80">
            <a href="#ub-specials" className="hover:text-amber-400">Specials</a>
            <a href="#ub-menu" className="hover:text-amber-400">Food Menu</a>
            <a href="#ub-gallery" className="hover:text-amber-400">Ambience</a>
            <a href="#ub-visit" className="hover:text-amber-400">Hours & Location</a>
          </nav>

          <a
            href={tableWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#140d0a] px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors"
          >
            <MessageCircle size={15} />
            Reserve Table
          </a>
        </div>
      </header>

      {/* Atmospheric Hero */}
      <section id="ub-home" className="relative py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-400/35 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Flame size={13} />
              Wood-Fired Kitchen & Coffee Bar • Demo Concept
            </span>

            <h1 className="font-bistro text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-white">
              Bold Street Flavours Meets Slow-Crafted Bistro Dining.
            </h1>

            <p className="text-base sm:text-lg text-amber-100/75 leading-relaxed">
              Welcome to Urban Bites—your neighborhood spot for charcoal-grilled tandoori plates,
              hand-stretched wood-fired flatbreads, smashed burgers, and cold-brewed specialty coffee.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#ub-menu"
                className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-[#140d0a] px-7 py-3.5 text-sm font-extrabold hover:brightness-110"
              >
                Explore Full Menu
              </a>
              <a
                href={tableWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-amber-400/40 bg-white/5 hover:bg-white/10 text-amber-200 px-7 py-3.5 text-sm font-bold"
              >
                Book a Table on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 rounded-3xl overflow-hidden border border-amber-500/25 shadow-2xl">
              <img
                src={URBANBITES_DATA.dishesImage}
                alt="Urban Bites signature burgers and wood-fired pizza"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
            <div className="col-span-5 rounded-3xl overflow-hidden border border-amber-500/25 shadow-2xl">
              <img
                src={URBANBITES_DATA.heroImage}
                alt="Urban Bites industrial bistro dining space"
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chef Specials */}
      <section id="ub-specials" className="py-14 bg-[#1c120d] border-y border-amber-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
            <Sparkles size={14} />
            Special Dishes
          </div>
          <h2 className="font-bistro text-3xl sm:text-4xl font-bold text-white mb-8">
            Kitchen Signatures Worth Coming Back For
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {URBANBITES_DATA.specials.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-[#241711] border border-amber-500/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-bistro text-xl font-bold text-white">{item.name}</h3>
                  <p className="mt-2 text-sm text-amber-100/70 leading-relaxed">{item.description}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-white/10 text-lg font-extrabold text-amber-400">
                  {item.price} <span className="text-xs font-normal text-amber-200/60">(Sample)</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Menu */}
      <section id="ub-menu" className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Curated Dining Menu (Sample Prices)
            </span>
            <h2 className="mt-2 font-bistro text-3xl sm:text-4xl font-bold text-white">
              Browse Our Food & Drink Menu
            </h2>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categoryKeys.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    activeTab === tab
                      ? 'bg-amber-500 text-[#140d0a]'
                      : 'bg-[#221610] text-amber-100/80 border border-amber-500/20 hover:border-amber-400'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {URBANBITES_DATA.menuCategories[activeTab].map((dish) => (
              <div
                key={dish.name}
                className="rounded-2xl bg-[#1e130e] border border-amber-500/15 p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3 h-3 rounded-sm border flex items-center justify-center ${
                        dish.veg ? 'border-emerald-400' : 'border-red-400'
                      }`}
                      title={dish.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          dish.veg ? 'bg-emerald-400' : 'bg-red-400'
                        }`}
                      />
                    </span>
                    <h3 className="font-bold text-base text-white">{dish.name}</h3>
                  </div>
                  <p className="mt-1.5 text-xs text-amber-100/65 leading-relaxed">{dish.desc}</p>
                </div>
                <span className="font-extrabold text-amber-400 text-base shrink-0">
                  {dish.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery & Hours */}
      <section id="ub-gallery" className="py-16 bg-[#1c120d] border-t border-amber-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <img
              src={URBANBITES_DATA.heroImage}
              alt="Cafe dining room"
              className="rounded-2xl h-56 sm:h-72 w-full object-cover border border-amber-500/20"
            />
            <img
              src={URBANBITES_DATA.dishesImage}
              alt="Fresh pizza and burgers"
              className="rounded-2xl h-56 sm:h-72 w-full object-cover border border-amber-500/20"
            />
          </div>

          <div id="ub-visit" className="lg:col-span-5 rounded-3xl bg-[#241711] border border-amber-500/25 p-7 space-y-5">
            <h2 className="font-bistro text-3xl font-bold text-white">Visit Urban Bites</h2>
            <div className="space-y-3 text-sm text-amber-100/80">
              <p className="flex items-start gap-2.5">
                <Clock size={17} className="text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">{URBANBITES_DATA.hours.daily}</strong>
                  {URBANBITES_DATA.hours.happyHours}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin size={17} className="text-amber-400 shrink-0 mt-0.5" />
                <span>{URBANBITES_DATA.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={17} className="text-amber-400 shrink-0" />
                <span>{URBANBITES_DATA.phoneDisplay}</span>
              </p>
            </div>

            <a
              href={tableWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#140d0a] px-6 py-3 text-sm font-extrabold"
            >
              <MessageCircle size={16} />
              Enquire Table / Takeaway on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0d0806] text-amber-100/50 py-6 px-4 text-center text-xs">
        {URBANBITES_DATA.brandName} — Fictional Restaurant & Cafe Demo Concept by WEBFORGE STUDIO.
      </footer>
    </div>
  );
}
