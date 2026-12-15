import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import { INDUSTRY_DEMOS, STUDIO_CONFIG } from '../../data/agencyData';

/**
 * Sticky top bar rendered across all 6 industry demo pages.
 * Clearly labels the site as a DEMO CONCEPT and lets visitors switch demos
 * or return to the WEBFORGE STUDIO agency portfolio.
 */
export default function DemoBanner({ currentId }) {
  const navigate = useNavigate();

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[200] h-[44px] bg-slate-950/95 backdrop-blur-md border-b border-white/15 text-white px-3 sm:px-5 flex items-center justify-between gap-2 text-xs shadow-lg"
      role="region"
      aria-label="Demo Navigation Bar"
    >
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <Link
          to="/#demos"
          className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200 transition-colors shrink-0"
        >
          <ArrowLeft size={14} />
          <span className="hidden sm:inline">Back to {STUDIO_CONFIG.brandName}</span>
          <span className="sm:hidden">Studio</span>
        </Link>

        <span className="h-3.5 w-px bg-white/20 hidden sm:inline-block" aria-hidden="true" />

        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/35 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-amber-300 shrink-0">
          <Sparkles size={10} />
          Demo Concept
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <label htmlFor="demo-switcher" className="sr-only">
          Switch Industry Demo
        </label>
        <select
          id="demo-switcher"
          value={currentId}
          onChange={(e) => {
            const chosen = INDUSTRY_DEMOS.find((d) => d.id === e.target.value);
            if (chosen) navigate(chosen.route);
          }}
          className="bg-slate-900 border border-white/20 rounded-md px-2 py-1 text-[11px] font-medium text-slate-100 focus:outline-none focus:border-cyan-400 cursor-pointer max-w-[140px] sm:max-w-none"
        >
          {INDUSTRY_DEMOS.map((demo) => (
            <option key={demo.id} value={demo.id}>
              {demo.name} ({demo.industry})
            </option>
          ))}
        </select>

        <Link
          to="/#contact"
          className="hidden md:inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-3 py-1 text-[11px] font-bold text-white hover:brightness-110 transition-all"
        >
          Want a site like this?
          <ExternalLink size={11} />
        </Link>
      </div>
    </div>
  );
}
