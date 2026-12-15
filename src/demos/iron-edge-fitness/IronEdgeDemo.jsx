import { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import DemoBanner from '../../components/common/DemoBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Facilities from './components/Facilities';
import Membership from './components/Membership';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { SITE_CONFIG } from '../../data/gymData';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import './gymTheme.css';

/**
 * Preserved IRON EDGE FITNESS website served as an interactive Gym & Fitness demo route.
 */
export default function IronEdgeDemo() {
  useEffect(() => {
    document.title = 'Iron Edge Fitness (Demo Concept) | WebForge Studio';
    const elements = document.querySelectorAll('.gym-theme .reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('reveal--visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const floatingWaUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    `Hello ${SITE_CONFIG.gymName}! I would like to enquire about gym membership plans.`
  );

  return (
    <div className="gym-theme">
      <DemoBanner currentId="iron-edge-fitness" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Facilities />
        <Membership />
        <Programs />
        <Trainers />
        <Gallery />
        <Contact />
      </main>
      <Footer />

      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span className="floating-wa__label">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
