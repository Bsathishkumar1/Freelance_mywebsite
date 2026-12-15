import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { HERO_HIGHLIGHTS, INDUSTRY_DEMOS } from '../../data/agencyData';

/**
 * Futuristic agency hero section featuring interactive multi-industry live preview visual.
 */
export default function AgencyHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDemo = INDUSTRY_DEMOS[activeIndex];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-[#040714] agency-grid-bg"
    >
      {/* Ambient Futuristic Glow Orbs */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full bg-violet-600/25 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 -right-24 w-[440px] h-[440px] rounded-full bg-cyan-500/20 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-orange-500/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Headline & Primary CTAs */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-6 backdrop-blur-md">
              <Sparkles size={14} className="text-orange-400" />
              Web Design Studio for Indian Local Businesses
            </div>

            <h1 className="font-agency-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight gradient-text-hero">
              Your Business Deserves a Powerful Digital Presence.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              We design modern websites that help local businesses attract customers, showcase their
              services and grow online.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-xl shadow-blue-600/30 hover:brightness-110 hover:-translate-y-0.5 transition-all"
              >
                Get a Free Website Consultation
                <ArrowRight size={18} />
              </a>

              <a
                href="#demos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/5 border border-white/20 px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:border-cyan-400/50 transition-all backdrop-blur-md"
              >
                <Layers size={18} className="text-cyan-400" />
                Explore Our Work
              </a>
            </div>

            {/* Service Highlights Strip */}
            <div className="mt-12 grid sm:grid-cols-3 gap-4">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 backdrop-blur-md"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500/25 to-cyan-500/25 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-3">
                      <Icon size={18} />
                    </div>
                    <h2 className="text-sm font-bold text-white">{item.title}</h2>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column — Interactive Animated Studio Browser Visual */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="relative">
              {/* Outer Gradient Glow Ring */}
              <div
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-violet-600/45 via-cyan-500/35 to-orange-500/40 blur-xl opacity-70"
                aria-hidden="true"
              />

              <div className="relative rounded-3xl glass-card p-3 sm:p-4 shadow-2xl">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl bg-slate-950/70 border border-white/10 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <div className="flex-1 max-w-[260px] mx-auto bg-white/5 border border-white/10 rounded-full px-3 py-1 text-[11px] text-slate-300 text-center truncate">
                    webforgestudio.demo/{activeDemo.id}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                    Demo
                  </span>
                </div>

                {/* Live Active Industry Preview */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-slate-900 group">
                  <motion.img
                    key={activeDemo.id}
                    src={activeDemo.image}
                    alt={`${activeDemo.name} preview`}
                    initial={{ opacity: 0.4, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45 }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040714] via-[#040714]/45 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-1">
                        {activeDemo.industry} • Demo Concept
                      </span>
                      <h3 className="font-agency-display text-2xl font-bold text-white">
                        {activeDemo.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-sm">
                        {activeDemo.tagline}
                      </p>
                    </div>

                    <Link
                      to={activeDemo.route}
                      className="inline-flex items-center gap-2 rounded-full bg-white text-slate-950 px-4 py-2 text-xs font-bold hover:bg-cyan-300 transition-colors shrink-0 self-start sm:self-auto"
                    >
                      Open Live Demo
                      <ExternalLink size={13} />
                    </Link>
                  </div>
                </div>

                {/* Interactive Industry Switcher Pills */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {INDUSTRY_DEMOS.map((demo, idx) => {
                    const Icon = demo.icon;
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={demo.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          active
                            ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-cyan-500/20'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                        }`}
                      >
                        <Icon size={13} />
                        {demo.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
