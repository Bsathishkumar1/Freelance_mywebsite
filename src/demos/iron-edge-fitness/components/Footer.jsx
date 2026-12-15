import { Dumbbell, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../../../data/gymData';
import { buildWhatsAppUrl } from '../../../utils/whatsapp';

/**
 * Site footer with brand mark, quick navigation, placeholder contact info, social links, and copyright.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    `Hello ${SITE_CONFIG.gymName}! I have an enquiry regarding membership.`
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a href="#home" className="brand-logo" aria-label={SITE_CONFIG.gymName}>
              <span className="brand-logo__mark" aria-hidden="true">
                <Dumbbell size={21} strokeWidth={2.4} />
              </span>
              <span className="brand-logo__text">
                <span className="brand-logo__name">
                  IRON <span>EDGE</span>
                </span>
                <span className="brand-logo__sub">FITNESS CLUB</span>
              </span>
            </a>
            <p className="footer__brand-desc">
              {SITE_CONFIG.tagline} A modern strength, conditioning, and personal training
              club designed for focused progress at every fitness level.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Explore More</h3>
            <ul className="footer__list">
              {NAV_LINKS.slice(4).map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact &amp; Social</h3>
            <ul className="footer__list">
              <li className="footer__link">
                <MapPin size={15} color="#FF5500" aria-hidden="true" />
                <span>{SITE_CONFIG.addressShort}</span>
              </li>
              <li>
                <a href={`tel:${SITE_CONFIG.phoneHref}`} className="footer__link">
                  <Phone size={15} color="#FF5500" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="footer__link">
                  <Mail size={15} color="#FF5500" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>

            <div className="footer__socials">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Instagram (Placeholder)"
              >
                <Instagram size={18} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="WhatsApp Enquiry"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {currentYear} {SITE_CONFIG.gymName}. All rights reserved.
          </p>
          <p>Sample prices &amp; placeholder contact details ready for customization.</p>
        </div>
      </div>
    </footer>
  );
}

