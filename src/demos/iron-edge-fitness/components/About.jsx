import { CheckCircle2, Compass, ShieldCheck, Target } from 'lucide-react';
import aboutGymImg from '../../../assets/images/about-gym.jpg';
import { ABOUT_CONTENT } from '../../../data/gymData';

/**
 * About Us section presenting club introduction, mission, vision, and key differentiators.
 */
export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container about-grid">
        <div className="about-media reveal">
          <img
            src={aboutGymImg}
            alt="Athlete preparing at the Olympic barbell platform inside IRON EDGE FITNESS"
            className="about-media__img"
            loading="lazy"
          />
          <div className="about-media__badge">
            <div>
              <p className="about-media__badge-title">Pro-Grade Environment</p>
              <p className="about-media__badge-sub">
                Climate-controlled zones, calibrated plates &amp; structured coaching
              </p>
            </div>
            <ShieldCheck size={28} color="#FF5500" aria-hidden="true" />
          </div>
        </div>

        <div className="reveal">
          <div className="section-header" style={{ marginBottom: '1.5rem' }}>
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-title">
              Engineered For <span>Real Results</span>
            </h2>
            <p className="section-subtitle">{ABOUT_CONTENT.intro}</p>
          </div>

          <div className="about-pillars">
            <article className="pillar-card">
              <div className="pillar-card__icon" aria-hidden="true">
                <Target size={20} />
              </div>
              <h3 className="pillar-card__title">Our Mission</h3>
              <p className="pillar-card__text">{ABOUT_CONTENT.mission}</p>
            </article>

            <article className="pillar-card">
              <div className="pillar-card__icon" aria-hidden="true">
                <Compass size={20} />
              </div>
              <h3 className="pillar-card__title">Our Vision</h3>
              <p className="pillar-card__text">{ABOUT_CONTENT.vision}</p>
            </article>
          </div>

          <h3
            className="font-display"
            style={{ fontSize: '1.35rem', marginBottom: '0.85rem', letterSpacing: '0.04em' }}
          >
            Why Choose IRON EDGE FITNESS?
          </h3>
          <ul className="why-list">
            {ABOUT_CONTENT.whyChooseUs.map((reason) => (
              <li key={reason} className="why-item">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

