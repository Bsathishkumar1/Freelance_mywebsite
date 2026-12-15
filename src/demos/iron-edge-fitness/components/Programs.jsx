import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PROGRAMS, SITE_CONFIG } from '../../../data/gymData';
import { buildProgramEnquiryMessage, buildWhatsAppUrl } from '../../../utils/whatsapp';

/**
 * Training Programs section showcasing six structured fitness tracks.
 */
export default function Programs() {
  return (
    <section id="programs" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Training Programs</span>
          <h2 className="section-title">
            Goal-Driven <span>Programs</span>
          </h2>
          <p className="section-subtitle">
            Whether you are stepping into a gym for the first time or chasing new personal
            records, our structured training tracks give you a clear roadmap.
          </p>
        </div>

        <div className="programs-grid">
          {PROGRAMS.map((program) => {
            const Icon = program.icon;
            const enquiryHref = buildWhatsAppUrl(
              SITE_CONFIG.whatsappNumber,
              buildProgramEnquiryMessage(SITE_CONFIG.gymName, program.title)
            );

            return (
              <article key={program.id} className="program-card reveal">
                <div>
                  <div className="program-card__top">
                    <div className="program-card__icon" aria-hidden="true">
                      <Icon size={24} />
                    </div>
                    <span className="program-card__tag">{program.focus}</span>
                  </div>
                  <h3 className="program-card__title">{program.title}</h3>
                  <p className="program-card__desc">{program.description}</p>
                </div>

                <a
                  href={enquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="program-card__link"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Enquire About Program</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

