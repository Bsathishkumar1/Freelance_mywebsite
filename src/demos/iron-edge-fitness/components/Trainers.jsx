import { Award } from 'lucide-react';
import { TRAINERS } from '../../../data/gymData';

/**
 * Trainers section presenting sample coach profiles ready for owner customization.
 */
export default function Trainers() {
  return (
    <section id="trainers" className="section section--alt">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="section-eyebrow">Coaching Team</span>
          <h2 className="section-title">
            Meet Our <span>Trainers</span>
          </h2>
          <p className="section-subtitle">
            Certified coaches focused on proper movement mechanics, progressive overload,
            and sustainable habit-building.
          </p>
        </div>

        <div className="trainers-grid">
          {TRAINERS.map((trainer) => (
            <article key={trainer.id} className="trainer-card reveal">
              <div className="trainer-card__media">
                <img
                  src={trainer.image}
                  alt={`${trainer.name} - ${trainer.specialization}`}
                  className="trainer-card__img"
                  loading="lazy"
                />
                <span className="trainer-card__exp-badge">
                  <Award
                    size={13}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }}
                    aria-hidden="true"
                  />
                  {trainer.experience}
                </span>
              </div>

              <div className="trainer-card__body">
                <p className="trainer-card__spec">{trainer.specialization}</p>
                <h3 className="trainer-card__name">{trainer.name}</h3>
                <p className="trainer-card__bio">{trainer.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="placeholder-note">
          Sample Trainer Profiles (Placeholder Content): Update trainer names, photos,
          specializations, and experience in <code>src/data/gymData.js</code> to match
          your coaching staff.
        </p>
      </div>
    </section>
  );
}

