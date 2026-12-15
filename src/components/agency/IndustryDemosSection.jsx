import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Info, Layers, Sparkles } from 'lucide-react';
import { INDUSTRY_DEMOS } from '../../data/agencyData';

/**
 * Showcase of 6 live, distinct industry website demos.
 * Every card opens an actual working standalone website route.
 */
export default function IndustryDemosSection() {
  return (
    <section
      id="demos"
      className="py-20 lg:py-28 bg-[#070b1c] border-t border-white/10 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-blue-600/15 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              <Layers size={14} />
              Industry-Wise Live Demos
            </span>
            <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Explore Real Working Websites Across 6 Industries
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              Every industry has its own visual language, customer journey, and layout. Click{' '}
              <strong className="text-white">View Demo</strong> on any project below to explore a full
              interactive website tailored to that business.
            </p>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 px-4 py-3 text-xs text-amber-200 max-w-md flex items-start gap-2.5">
            <Info size={16} className="text-amber-300 shrink-0 mt-0.5" />
            <span>
              <strong>Demo Concept Disclosure:</strong> All 6 showcase brands below are fictional{' '}
              <strong>DEMO CONCEPTS</strong> created by WEBFORGE STUDIO to demonstrate our capabilities—not
              real client endorsements.
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {INDUSTRY_DEMOS.map((demo, idx) => {
            const Icon = demo.icon;
            return (
              <motion.article
                key={demo.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group rounded-3xl glass-card glass-card-hover overflow-hidden flex flex-col"
              >
                {/* Browser Frame Preview Header */}
                <div className="p-3 pb-0">
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950">
                    {/* Mini Browser Chrome */}
                    <div className="flex items-center justify-between px-3 py-2 bg-slate-900/90 border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {demo.themeColors.map((hex) => (
                          <span
                            key={hex}
                            title={`Theme color ${hex}`}
                            className="w-2.5 h-2.5 rounded-full border border-white/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Preview Thumbnail */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={demo.image}
                        alt={`${demo.name} — ${demo.industry} demo preview`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

                      {/* Demo Concept Badge */}
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-amber-400/40 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-amber-300">
                        <Sparkles size={10} />
                        {demo.badge}
                      </span>

                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                        <Icon size={13} className="text-cyan-300" />
                        {demo.industry}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-agency-display text-2xl font-bold text-white">
                    {demo.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed flex-1">
                    {demo.description}
                  </p>

                  {/* Feature Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {demo.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Demo Button */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-400">{demo.highlights[0]}</span>
                    <Link
                      to={demo.route}
                      className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${demo.accentGradient} px-5 py-2.5 text-xs font-bold text-white shadow-lg hover:brightness-110 hover:gap-2 transition-all`}
                    >
                      View Demo
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
