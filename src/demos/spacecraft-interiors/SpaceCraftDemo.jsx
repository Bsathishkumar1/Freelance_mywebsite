import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Sofa,
} from 'lucide-react';
import DemoBanner from '../../components/common/DemoBanner';
import { SPACECRAFT_DATA } from '../../data/demosData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * SpaceCraft Interiors — Architectural alabaster, charcoal & champagne gold studio (DEMO CONCEPT).
 */
export default function SpaceCraftDemo() {
  const [roomFilter, setRoomFilter] = useState('All');
  const [consult, setConsult] = useState({
    name: '',
    phone: '',
    propertyType: '3BHK Apartment',
    scope: 'Full Home Turnkey Interiors',
    city: '',
  });
  const [formError, setFormError] = useState('');
  const [waReady, setWaReady] = useState('');

  useEffect(() => {
    document.title = 'SpaceCraft Interiors (Demo Concept) | WebForge Studio';
  }, []);

  const roomTabs = ['All', 'Kitchen', 'Living Room', 'Bedroom', 'Full Home'];
  const filteredProjects =
    roomFilter === 'All'
      ? SPACECRAFT_DATA.projects
      : SPACECRAFT_DATA.projects.filter((p) => p.room === roomFilter);

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    if (!consult.name.trim() || consult.phone.replace(/[^\d]/g, '').length < 10) {
      setFormError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setFormError('');
    const msg = [
      `Hello ${SPACECRAFT_DATA.brandName}! I would like to book an interior design consultation.`,
      `Name: ${consult.name}`,
      `Phone: ${consult.phone}`,
      `Property: ${consult.propertyType}`,
      `Scope: ${consult.scope}`,
      consult.city ? `Location: ${consult.city}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(SPACECRAFT_DATA.whatsappNumber, msg);
    setWaReady(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#f5f2eb] text-stone-900 pt-[44px]">
      <DemoBanner currentId="spacecraft-interiors" />

      {/* Minimalist Architectural Header */}
      <header className="sticky top-[44px] z-40 bg-[#f5f2eb]/95 backdrop-blur-md border-b border-stone-300/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
          <a href="#sc-home" className="flex items-center gap-2.5">
            <span className="w-9 h-9 border border-stone-900 flex items-center justify-center">
              <Sofa size={18} />
            </span>
            <div>
              <span className="font-editorial text-2xl font-bold tracking-wide text-stone-900 block leading-none">
                SPACECRAFT
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-stone-500">
                Interiors • Demo Concept
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest font-semibold text-stone-700">
            <a href="#sc-spaces" className="hover:text-stone-950">Spaces</a>
            <a href="#sc-projects" className="hover:text-stone-950">Completed Work</a>
            <a href="#sc-consult" className="hover:text-stone-950">Consultation</a>
          </nav>

          <a
            href="#sc-consult"
            className="border border-stone-900 bg-stone-900 hover:bg-stone-800 text-[#f5f2eb] px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            Book Design Call
          </a>
        </div>
      </header>

      {/* Architectural Hero */}
      <section id="sc-home" className="py-14 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9b7a3e] font-bold">
                <Compass size={14} />
                Modern Home Interiors • Demo Concept
              </span>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] text-stone-900">
                Spaces Sculpted with Calm Light & Honest Materials.
              </h1>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                We design bespoke modular kitchens, serene master bedrooms, and contemporary living
                rooms tailored to urban Indian apartments and independent villas.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#sc-consult"
                  className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-6 py-3.5 text-xs uppercase tracking-widest font-bold"
                >
                  Schedule Design Consultation
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#sc-projects"
                  className="inline-flex items-center gap-2 border border-stone-400 hover:border-stone-900 px-6 py-3.5 text-xs uppercase tracking-widest font-bold text-stone-900"
                >
                  View Portfolio
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-12 gap-4">
              <div className="col-span-12 sm:col-span-8 overflow-hidden rounded-sm shadow-xl">
                <img
                  src={SPACECRAFT_DATA.spaces[1].image}
                  alt="Contemporary living room design"
                  className="w-full h-72 sm:h-[420px] object-cover"
                />
              </div>
              <div className="col-span-12 sm:col-span-4 flex flex-col gap-4">
                <img
                  src={SPACECRAFT_DATA.spaces[0].image}
                  alt="Luxury modular kitchen"
                  className="w-full h-44 sm:h-[202px] object-cover rounded-sm shadow-md"
                />
                <img
                  src={SPACECRAFT_DATA.spaces[2].image}
                  alt="Serene master bedroom"
                  className="w-full h-44 sm:h-[202px] object-cover rounded-sm shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room-by-Room Signatures */}
      <section id="sc-spaces" className="py-16 bg-stone-900 text-[#f5f2eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#d4b06a] font-bold">
                Signature Spaces
              </span>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-semibold">
                Tailored Design for Every Room
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 max-w-md">
              End-to-end 3D visualization, material curation, and turnkey site execution.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-7">
            {SPACECRAFT_DATA.spaces.map((space) => (
              <article key={space.id} className="group border border-white/10 bg-stone-950/60 overflow-hidden">
                <div className="h-64 overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] uppercase tracking-widest text-[#d4b06a]">
                    {space.subtitle}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-white">
                    {space.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-stone-400 leading-relaxed">
                    {space.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Completed Project Gallery */}
      <section id="sc-projects" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#9b7a3e] font-bold">
                Curated Showcase (Sample Concepts)
              </span>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-stone-900">
                Completed Project Gallery
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {roomTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRoomFilter(tab)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider font-bold border transition-colors ${
                    roomFilter === tab
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white/60 text-stone-700 border-stone-300 hover:border-stone-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-7">
            {filteredProjects.map((proj) => (
              <div key={proj.id} className="bg-white border border-stone-200 overflow-hidden shadow-sm">
                <img src={proj.image} alt={proj.title} className="w-full h-72 object-cover" />
                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#9b7a3e] font-bold">
                      {proj.room} • {proj.area}
                    </span>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-stone-900">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">{proj.finish}</p>
                  </div>
                  <a
                    href="#sc-consult"
                    className="text-xs uppercase tracking-wider font-bold text-stone-900 border-b border-stone-900 pb-0.5 self-start sm:self-center"
                  >
                    Enquire Similar →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Consultation Enquiry */}
      <section id="sc-consult" className="py-16 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#9b7a3e] font-bold">
              <CalendarCheck size={14} />
              Design Consultation
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-stone-900">
              Let’s Plan Your Home Interior
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Share your apartment configuration and preferred scope. Our studio prepares an initial
              layout & finish walkthrough over WhatsApp or in-studio.
            </p>
            <div className="space-y-3 pt-4 border-t border-stone-200 text-sm text-stone-700">
              <p className="flex items-center gap-2.5">
                <MapPin size={16} className="text-[#9b7a3e]" />
                {SPACECRAFT_DATA.address}
              </p>
              <p className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#9b7a3e]" />
                {SPACECRAFT_DATA.phoneDisplay}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleConsultSubmit}
            className="lg:col-span-7 bg-[#f5f2eb] border border-stone-300 p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sc-name" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  id="sc-name"
                  type="text"
                  value={consult.name}
                  onChange={(e) => setConsult({ ...consult, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full bg-white border border-stone-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="sc-phone" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="sc-phone"
                  type="tel"
                  value={consult.phone}
                  onChange={(e) => setConsult({ ...consult, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full bg-white border border-stone-300 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sc-prop" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Property Type
                </label>
                <select
                  id="sc-prop"
                  value={consult.propertyType}
                  onChange={(e) => setConsult({ ...consult, propertyType: e.target.value })}
                  className="w-full bg-white border border-stone-300 px-3.5 py-2.5 text-sm"
                >
                  <option>2BHK Apartment</option>
                  <option>3BHK Apartment</option>
                  <option>Independent Villa</option>
                  <option>Commercial / Studio</option>
                </select>
              </div>
              <div>
                <label htmlFor="sc-scope" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Design Scope
                </label>
                <select
                  id="sc-scope"
                  value={consult.scope}
                  onChange={(e) => setConsult({ ...consult, scope: e.target.value })}
                  className="w-full bg-white border border-stone-300 px-3.5 py-2.5 text-sm"
                >
                  <option>Full Home Turnkey Interiors</option>
                  <option>Modular Kitchen Only</option>
                  <option>Living & Dining Makeover</option>
                  <option>Bedroom & Wardrobes</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="sc-city" className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                City / Locality (Optional)
              </label>
              <input
                id="sc-city"
                type="text"
                value={consult.city}
                onChange={(e) => setConsult({ ...consult, city: e.target.value })}
                placeholder="e.g. Indiranagar, Bengaluru"
                className="w-full bg-white border border-stone-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            {formError && <p className="text-xs font-semibold text-red-700">{formError}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-6 py-3.5 text-xs uppercase tracking-widest font-bold cursor-pointer"
            >
              <MessageCircle size={16} />
              Book Consultation via WhatsApp
            </button>

            {waReady && (
              <div className="bg-emerald-50 border border-emerald-200 p-3 flex items-center justify-between text-xs text-emerald-900">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-700" />
                  Consultation request prepared!
                </span>
                <a href={waReady} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                  Open WhatsApp
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-stone-950 text-stone-400 py-6 px-4 text-center text-xs">
        {SPACECRAFT_DATA.brandName} — Fictional Interior Design Studio Demo Concept by WEBFORGE STUDIO.
      </footer>
    </div>
  );
}
