import { motion } from 'framer-motion';
import { CheckCircle2, Compass, MonitorSmartphone, Sparkles } from 'lucide-react';
import { ABOUT_STUDIO } from '../../data/agencyData';

/**
 * About Our Studio section — grounded, honest overview without fabricated history or headcounts.
 */
export default function AboutStudio() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#070b1c] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Narrative */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              <Compass size={14} />
              {ABOUT_STUDIO.eyebrow}
            </span>

            <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {ABOUT_STUDIO.title}
            </h2>

            <div className="mt-6 space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>{ABOUT_STUDIO.whoWeAre}</p>
              <p>{ABOUT_STUDIO.whatWeDo}</p>
              <div className="rounded-2xl bg-gradient-to-r from-violet-950/60 to-cyan-950/40 border border-cyan-400/25 p-5">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                  <Sparkles size={16} className="text-orange-400" />
                  Why Local Businesses Need a Dedicated Website
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {ABOUT_STUDIO.whyWebsitesMatter}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Approach & Commitment Cards */}
          <motion.div
            className="lg:col-span-6 grid sm:grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {ABOUT_STUDIO.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl glass-card glass-card-hover p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-cyan-400 tracking-widest">
                      0{idx + 1}
                    </span>
                    <CheckCircle2 size={18} className="text-violet-400" />
                  </div>
                  <h3 className="font-agency-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-orange-500/10 via-violet-500/10 to-cyan-500/10 border border-white/10 p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-violet-600 flex items-center justify-center text-white shrink-0">
                <MonitorSmartphone size={22} />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm sm:text-base">
                  Responsive & Modern Design Commitment
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Every website is crafted from scratch for crisp mobile readability, fast load times,
                  and clean visual hierarchy—never cramped or generic.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
