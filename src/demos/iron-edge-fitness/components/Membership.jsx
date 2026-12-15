import { Check, Info, MessageCircle, Sparkles } from 'lucide-react';
import { MEMBERSHIP_PLANS, SITE_CONFIG } from '../../../data/gymData';
import { buildPlanEnquiryMessage, buildWhatsAppUrl } from '../../../utils/whatsapp';

/**
 * Membership & Pricing section featuring four configurable plans with direct WhatsApp links.
 */
export default function Membership() {
  return (
    <section id="membership" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="section-eyebrow">Membership &amp; Pricing</span>
          <h2 className="section-title">
            Transparent Plans. <span>Zero Guesswork.</span>
          </h2>
          <p className="section-subtitle">
            Choose the membership duration that fits your training commitment. Tap any plan
            below to connect instantly with our front desk on WhatsApp.
          </p>
        </div>

        <div className="pricing-grid">
          {MEMBERSHIP_PLANS.map((plan) => {
            const whatsappHref = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumber,
              buildPlanEnquiryMessage(SITE_CONFIG.gymName, plan)
            );

            return (
              <article
                key={plan.id}
                className={`pricing-card reveal ${
                  plan.bestValue ? 'pricing-card--featured' : ''
                }`}
              >
                {plan.bestValue && (
                  <div className="pricing-card__badge">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>Best Value</span>
                  </div>
                )}

                <div>
                  <span className="pricing-card__duration">{plan.duration}</span>
                  <h3 className="pricing-card__name">{plan.name}</h3>

                  <div className="pricing-card__price-wrap">
                    <span className="pricing-card__price">{plan.price}</span>
                    <span className="pricing-card__period">{plan.periodLabel}</span>
                  </div>

                  <ul className="pricing-card__features">
                    {plan.features.map((feature) => (
                      <li key={feature} className="pricing-card__feature">
                        <Check size={17} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn pricing-card__cta ${
                    plan.bestValue ? 'btn-primary' : 'btn-outline-accent'
                  }`}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Join Now / Enquire Now
                </a>
              </article>
            );
          })}
        </div>

        <p className="pricing-disclaimer">
          <Info size={16} color="#FF5500" aria-hidden="true" />
          <span>
            Note: These are sample membership prices that the gym owner can easily update
            anytime in <code>src/data/gymData.js</code>.
          </span>
        </p>
      </div>
    </section>
  );
}

