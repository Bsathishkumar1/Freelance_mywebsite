import { ArrowRight, Compass, Flame } from 'lucide-react';
import heroGymImg from '../../../assets/images/hero-gym.jpg';
import { HERO_STATS, SITE_CONFIG } from '../../../data/gymData';

/**
 * Full-bleed hero section introducing IRON EDGE FITNESS, starting price, and primary CTAs.
 */
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <img
          src={heroGymImg}
          alt="IRON EDGE FITNESS luxury strength and conditioning floor"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" aria-hidden="true" />
          <Flame size={14} aria-hidden="true" />
          <span>Memberships Starting at {SITE_CONFIG.startingPrice} / Month</span>
        </div>

        <p className="hero__gym-name">{SITE_CONFIG.gymName}</p>
        <h1 className="hero__title">
          BUILD STRENGTH.
          <br />
          <span>BUILD CONFIDENCE.</span>
        </h1>

        <p className="hero__intro">{SITE_CONFIG.heroIntro}</p>

        <div className="hero__actions">
          <a href="#membership" className="btn btn-primary">
            Join Now
            <ArrowRight size={18} />
          </a>
          <a href="#facilities" className="btn btn-secondary">
            <Compass size={18} />
            Explore Facilities
          </a>
        </div>

        <div className="hero__highlights">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <span
                className={`hero-stat__value ${
                  stat.accent ? 'hero-stat__value--accent' : ''
                }`}
              >
                {stat.value}
              </span>
              <span className="hero-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

