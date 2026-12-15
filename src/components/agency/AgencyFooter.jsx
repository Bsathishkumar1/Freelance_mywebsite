import { Link } from 'react-router-dom';
import { Github, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { AGENCY_NAV_LINKS, INDUSTRY_DEMOS, SERVICES, STUDIO_CONFIG } from '../../data/agencyData';

/**
 * Comprehensive agency footer with studio brand, navigation, services, industry demos, and socials.
 */
export default function AgencyFooter() {
  return (
    <footer className="bg-[#03050f] border-t border-white/10 pt-16 pb-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#hero" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 p-[1.5px]">
                <span className="w-full h-full rounded-[10px] bg-[#060b1e] flex items-center justify-center font-agency-display font-bold text-lg text-white">
                  {STUDIO_CONFIG.brandMarkText}
                </span>
              </span>
              <span className="font-agency-display font-bold text-lg tracking-wider text-white">
                {STUDIO_CONFIG.brandFirst}{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-orange-400 bg-clip-text text-transparent">
                  {STUDIO_CONFIG.brandSecond}
                </span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {STUDIO_CONFIG.tagline}. Modern, responsive, and conversion-focused websites built for
              growing businesses across India.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href={STUDIO_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={STUDIO_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors"
              >
                <Github size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {AGENCY_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="hover:text-cyan-300 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-cyan-300 transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industry Demos & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Industry Demos (Concepts)
            </h3>
            <ul className="space-y-2 text-sm mb-6">
              {INDUSTRY_DEMOS.map((demo) => (
                <li key={demo.id}>
                  <Link to={demo.route} className="hover:text-cyan-300 transition-colors">
                    {demo.name} — <span className="text-slate-500">{demo.industry}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Phone size={13} className="text-cyan-400 shrink-0" />
                {STUDIO_CONFIG.phoneDisplay}
              </p>
              <p className="flex items-center gap-2 break-all">
                <Mail size={13} className="text-violet-400 shrink-0" />
                {STUDIO_CONFIG.email}
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={13} className="text-orange-400 shrink-0" />
                {STUDIO_CONFIG.location}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            All industry showcase brands are fictional demo concepts built to demonstrate capabilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
