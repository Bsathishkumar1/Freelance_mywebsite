import { Clock, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../../data/gymData';
import { buildWhatsAppUrl } from '../../../utils/whatsapp';

/**
 * Contact section with placeholder club details, hours, Google Maps placeholder, and WhatsApp CTA.
 */
export default function Contact() {
  const generalWhatsappUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    `Hello ${SITE_CONFIG.gymName} team! I would like to book a gym tour and learn more about memberships.`
  );

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Visit &amp; Connect</span>
          <h2 className="section-title">
            Contact <span>Us</span>
          </h2>
          <p className="section-subtitle">
            Drop by for a guided facility tour or message us directly on WhatsApp to book
            your complimentary trial session.
          </p>
        </div>

        <div className="contact-grid">
          <div className="reveal">
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="contact-card__label">Gym Address</p>
                  <p className="contact-card__value">{SITE_CONFIG.address}</p>
                  <p className="contact-card__sub">Placeholder address â€” update before launch</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="contact-card__label">Phone Number</p>
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="contact-card__value"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="contact-card__sub">Placeholder phone â€” update before launch</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="contact-card__label">Email Address</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="contact-card__value"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <p className="contact-card__sub">Placeholder email â€” update before launch</p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon" aria-hidden="true">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="contact-card__label">Opening Hours</p>
                  <p className="contact-card__value">{SITE_CONFIG.hoursWeekdays}</p>
                  <p className="contact-card__sub">{SITE_CONFIG.hoursWeekend}</p>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} aria-hidden="true" />
                WhatsApp Enquiry
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Instagram size={18} aria-hidden="true" />
                {SITE_CONFIG.instagramHandle} (Placeholder)
              </a>
            </div>
          </div>

          <div className="map-placeholder reveal">
            <div className="map-placeholder__pin" aria-hidden="true">
              <MapPin size={28} />
            </div>
            <h3 className="map-placeholder__title">Google Maps Location Placeholder</h3>
            <p className="map-placeholder__text">
              Replace this card with your live Google Maps iframe embed or pin URL in{' '}
              <code>src/components/Contact.jsx</code> and <code>src/data/gymData.js</code>.
            </p>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-accent"
            >
              Open Map Location
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

