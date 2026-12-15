import { FACILITIES } from '../../../data/gymData';

/**
 * Facilities showcase rendering all 12 gym zones and amenities as visual image cards.
 */
export default function Facilities() {
  return (
    <section id="facilities" className="section">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="section-eyebrow">World-Class Amenities</span>
          <h2 className="section-title">
            Our Gym <span>Facilities</span>
          </h2>
          <p className="section-subtitle">
            Twelve purpose-built training zones and member comforts designed to keep your
            workouts focused, safe, and effortless from warm-up to recovery.
          </p>
        </div>

        <div className="facilities-grid">
          {FACILITIES.map((facility) => {
            const Icon = facility.icon;
            return (
              <article key={facility.id} className="facility-card reveal">
                <div className="facility-card__media">
                  <span className="facility-card__icon-badge" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="facility-card__img"
                    loading="lazy"
                  />
                </div>
                <div className="facility-card__body">
                  <h3 className="facility-card__title">{facility.title}</h3>
                  <p className="facility-card__desc">{facility.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

