import { motion } from 'framer-motion';
import { SERVICES } from '../../data/agencyData';

/**
 * 9-card Services showcase covering development, catalogues, SEO, hosting, and maintenance.
 */
export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#040714] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
            Our Services
          </span>
          <h2 className="mt-3 font-agency-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            End-to-End Web Solutions Built for Real Businesses
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Whether you are launching your first business website, digitizing a product catalogue, or
            modernizing an older site, we handle design, build, and launch cleanly.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group rounded-2xl glass-card glass-card-hover p-6 flex flex-col"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} p-[1px] shadow-lg mb-5`}
                >
                  <div className="w-full h-full rounded-[11px] bg-[#090e24] flex items-center justify-center text-white group-hover:bg-transparent transition-colors">
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className="font-agency-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed flex-1">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
