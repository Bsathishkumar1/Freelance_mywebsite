import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS_TYPES, PRICING_PACKAGES, STUDIO_CONFIG } from '../../data/agencyData';
import { buildAgencyEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Contact / Get a Free Quote section with frontend validation and WhatsApp enquiry builder.
 */
export default function ContactSection({ selectedPackage }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    businessName: '',
    businessType: BUSINESS_TYPES[0],
    packageInterest: selectedPackage || '',
    requirements: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({ ...prev, packageInterest: selectedPackage }));
    }
  }, [selectedPackage]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!form.businessType) {
      nextErrors.businessType = 'Please select your business category.';
    }
    if (!form.requirements.trim() || form.requirements.trim().length < 10) {
      nextErrors.requirements = 'Please share a brief note about your website needs (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildAgencyEnquiryMessage(STUDIO_CONFIG.brandName, form);
    const waUrl = buildWhatsAppUrl(STUDIO_CONFIG.whatsappNumber, message);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const directWaUrl = buildWhatsAppUrl(
    STUDIO_CONFIG.whatsappNumber,
    `Hello ${STUDIO_CONFIG.brandName}! I would like to discuss a website for my business.`
  );

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#040714] border-t border-white/10 relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-violet-600/20 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column — Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                Get A Free Quote
              </span>
              <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Let’s Build Your Business Website
              </h2>
              <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                Tell us about your shop, studio, clinic, restaurant, or startup. Your enquiry
                prepares a structured WhatsApp message directly—no slow forms or waiting.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl glass-card glass-card-hover p-5 border-emerald-400/30"
              >
                <span className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                  <MessageCircle size={22} />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Fastest Response
                  </span>
                  <h3 className="font-bold text-white text-base">Chat on WhatsApp</h3>
                  <p className="text-xs text-slate-400">Instant consultation & project discussion</p>
                </div>
              </a>

              <div className="rounded-2xl glass-card p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-cyan-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">Phone</p>
                    <a
                      href={`tel:${STUDIO_CONFIG.phoneHref}`}
                      className="text-sm font-semibold text-white hover:text-cyan-300"
                    >
                      {STUDIO_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-violet-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">Email</p>
                    <p className="text-sm font-semibold text-white break-all">
                      {STUDIO_CONFIG.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-orange-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">Service Region</p>
                    <p className="text-sm font-semibold text-white">{STUDIO_CONFIG.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl glass-card p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  {errors.phone && <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="lead-biz-name" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Business Name (Optional)
                  </label>
                  <input
                    id="lead-biz-name"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder="e.g. Apex Fitness Studio"
                    className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label htmlFor="lead-biz-type" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Business Type *
                  </label>
                  <select
                    id="lead-biz-type"
                    value={form.businessType}
                    onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                    className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.businessType && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.businessType}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="lead-pkg" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Interested Package (Optional)
                </label>
                <select
                  id="lead-pkg"
                  value={form.packageInterest}
                  onChange={(e) => setForm({ ...form, packageInterest: e.target.value })}
                  className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="">Not sure yet — suggest best option</option>
                  {PRICING_PACKAGES.map((pkg) => {
                    const label = `${pkg.name} (${pkg.price} ${pkg.suffix})`;
                    return (
                      <option key={pkg.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label htmlFor="lead-req" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Project Requirements *
                </label>
                <textarea
                  id="lead-req"
                  rows={4}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  placeholder="Tell us what pages, product catalogue, or features you need (e.g. menu showcase, WhatsApp quote, photo gallery)..."
                  className="w-full rounded-xl bg-slate-950/80 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                {errors.requirements && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.requirements}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-7 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-blue-600/25 hover:brightness-110 transition-all cursor-pointer"
              >
                <Send size={17} />
                Prepare & Send Enquiry on WhatsApp
              </button>

              {submittedUrl && (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-200">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      Your enquiry message is ready! If WhatsApp didn’t open automatically, use the
                      button to launch it.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-slate-950 font-bold px-4 py-2 shrink-0 hover:bg-emerald-400"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
