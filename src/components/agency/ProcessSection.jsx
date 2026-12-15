import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../../data/agencyData';

/**
 * 7-step animated development timeline from requirements discovery to custom domain launch.
 */
export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-[#040714] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
            Our Development Process
          </span>
          <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            From Idea to Live Custom Domain in 7 Clear Steps
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            A transparent, step-by-step workflow so you always know what we are building and what
            comes next.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Vertical Center Connector */}
          <div
            className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-violet-500/60 via-cyan-400/60 to-orange-500/60"
            aria-hidden="true"
          />

          <div className="space-y-6 lg:space-y-8">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`relative flex flex-col lg:flex-row items-stretch lg:items-center gap-4 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Step Card */}
                  <div className="lg:w-[calc(50%-2.5rem)] rounded-2xl glass-card glass-card-hover p-6">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-400">
                        Step {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/15 flex items-center justify-center text-cyan-300">
                        <Icon size={18} />
                      </div>
                    </div>
                    <h3 className="font-agency-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Timeline Node */}
                  <div className="hidden lg:flex w-20 justify-center shrink-0">
                    <div className="w-11 h-11 rounded-full bg-[#090e24] border-2 border-cyan-400 shadow-lg shadow-cyan-500/25 flex items-center justify-center font-agency-display font-bold text-sm text-white">
                      {item.step}
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-[calc(50%-2.5rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
