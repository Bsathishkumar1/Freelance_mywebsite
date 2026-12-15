import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import AgencyNavbar from '../components/agency/AgencyNavbar';
import AgencyHero from '../components/agency/AgencyHero';
import AboutStudio from '../components/agency/AboutStudio';
import ServicesSection from '../components/agency/ServicesSection';
import IndustryDemosSection from '../components/agency/IndustryDemosSection';
import ProcessSection from '../components/agency/ProcessSection';
import PricingSection from '../components/agency/PricingSection';
import WhyChooseUsSection from '../components/agency/WhyChooseUsSection';
import FaqSection from '../components/agency/FaqSection';
import ContactSection from '../components/agency/ContactSection';
import AgencyFooter from '../components/agency/AgencyFooter';
import { STUDIO_CONFIG } from '../data/agencyData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Main WEBFORGE STUDIO agency portfolio homepage assembling all 10 required sections.
 */
export default function HomePage() {
  const [selectedPackage, setSelectedPackage] = useState('');

  useEffect(() => {
    document.title = `${STUDIO_CONFIG.brandName} | Websites for Local Businesses & Startups`;
  }, []);

  const floatingWaUrl = buildWhatsAppUrl(
    STUDIO_CONFIG.whatsappNumber,
    `Hello ${STUDIO_CONFIG.brandName}! I would like a free website consultation for my business.`
  );

  return (
    <div className="min-h-screen bg-[#040714] text-white">
      <AgencyNavbar />
      <main>
        <AgencyHero />
        <AboutStudio />
        <ServicesSection />
        <IndustryDemosSection />
        <ProcessSection />
        <PricingSection onSelectPackage={setSelectedPackage} />
        <WhyChooseUsSection />
        <FaqSection />
        <ContactSection selectedPackage={selectedPackage} />
      </main>
      <AgencyFooter />

      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-4 py-3 shadow-2xl shadow-emerald-500/30 hover:-translate-y-0.5 transition-all"
      >
        <MessageCircle size={19} />
        <span className="hidden sm:inline">Free WhatsApp Consult</span>
      </a>
    </div>
  );
}
