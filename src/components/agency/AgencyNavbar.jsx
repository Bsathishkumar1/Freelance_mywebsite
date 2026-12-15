import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import { AGENCY_NAV_LINKS, STUDIO_CONFIG } from '../../data/agencyData';

/**
 * Sticky glassmorphic top navigation bar for WEBFORGE STUDIO.
 */
export default function AgencyNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#040714]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/40'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo — Edit brand name & mark in src/data/agencyData.js */}
          <a href="#hero" className="flex items-center gap-3 shrink-0 group">
            <span className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 p-[1.5px] shadow-lg shadow-violet-600/30 group-hover:scale-105 transition-transform">
              <span className="w-full h-full rounded-[10px] bg-[#060b1e] flex items-center justify-center font-agency-display font-bold text-lg text-white">
                {STUDIO_CONFIG.brandMarkText}
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-agency-display font-bold text-base sm:text-lg tracking-wider text-white">
                {STUDIO_CONFIG.brandFirst}{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-orange-400 bg-clip-text text-transparent">
                  {STUDIO_CONFIG.brandSecond}
                </span>
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-slate-400 mt-0.5">
                Digital Web Agency
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {AGENCY_NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              <Sparkles size={15} />
              Free Consultation
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white hover:bg-white/10"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 pt-24 pb-8 px-6 bg-[#040714]/98 backdrop-blur-2xl flex flex-col justify-between lg:hidden overflow-y-auto">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {AGENCY_NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3.5 px-3 rounded-xl text-lg font-agency-display font-semibold text-slate-200 hover:text-white hover:bg-white/5 border-b border-white/5"
              >
                <span>{link.label}</span>
                <ArrowRight size={18} className="text-cyan-400" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-base font-bold text-white shadow-xl"
          >
            Get a Free Website Consultation
            <ArrowRight size={18} />
          </a>
        </div>
      )}
    </>
  );
}
