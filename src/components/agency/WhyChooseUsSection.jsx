import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../../data/agencyData';

/**
 * Why Choose Us highlights tailored to local Indian business owners.
 */
export default function WhyChooseUsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#040714] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              Why Choose Us
            </span>
            <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Built for Trust, Speed, and Real Local Enquiries
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Every design choice focuses on making your business look credible and making it easy for
            customers to reach you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl glass-card glass-card-hover p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500/20 via-violet-500/20 to-cyan-500/20 border border-white/15 flex items-center justify-center text-orange-300 shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-agency-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
