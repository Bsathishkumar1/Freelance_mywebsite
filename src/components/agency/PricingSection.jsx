import { motion } from 'framer-motion';
import { ArrowRight, Check, Info, Sparkles } from 'lucide-react';
import { PRICING_PACKAGES } from '../../data/agencyData';

/**
 * 3 editable INR pricing packages with transparent scope & disclaimer.
 */
export default function PricingSection({ onSelectPackage }) {
  const handleChoose = (pkgName) => {
    if (onSelectPackage) onSelectPackage(pkgName);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#070b1c] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Pricing Packages
          </span>
          <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Flexible Packages Tailored for Local Growth
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Clear starting packages in INR designed to match different stages of your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`relative rounded-3xl p-7 flex flex-col ${
                pkg.featured
                  ? 'bg-gradient-to-b from-violet-950/90 via-[#0d1430] to-[#080d20] border-2 border-cyan-400/60 shadow-2xl shadow-cyan-500/15'
                  : 'glass-card'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                  <Sparkles size={12} />
                  {pkg.badge}
                </div>
              )}

              {!pkg.featured && (
                <span className="inline-block self-start text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-4">
                  {pkg.badge}
                </span>
              )}

              <h3 className={`font-agency-display text-xl font-bold text-white ${pkg.featured ? 'mt-3' : ''}`}>
                {pkg.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-agency-display text-4xl sm:text-5xl font-bold text-white">
                  {pkg.price}
                </span>
                <span className="text-sm font-medium text-slate-400">{pkg.suffix}</span>
              </div>

              <p className="mt-3 text-sm text-slate-300 leading-relaxed">{pkg.description}</p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 flex-1">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                      <Check size={12} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleChoose(`${pkg.name} (${pkg.price} ${pkg.suffix})`)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                  pkg.featured
                    ? 'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/25 hover:brightness-110'
                    : 'bg-white/10 text-white border border-white/15 hover:bg-white/15 hover:border-cyan-400/40'
                }`}
              >
                Request Quote for {pkg.name.split(' ')[0]}
                <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Transparent Pricing Disclaimer */}
        <div className="mt-10 rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex items-start gap-3 max-w-4xl mx-auto">
          <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <strong className="text-white">Pricing Note:</strong> The amounts above are indicative
            starting prices. Your final quote depends on exact page count, content readiness, product
            catalogue size, and custom requirements. Domain registration, third-party hosting upgrades,
            or paid third-party tools are not included unless explicitly specified in your project
            proposal.
          </p>
        </div>
      </div>
    </section>
  );
}
