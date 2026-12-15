import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../../data/gymData';

/**
 * Filterable photo gallery with an accessible full-screen lightbox modal.
 */
export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Inside The Club</span>
          <h2 className="section-title">
            Photo <span>Gallery</span>
          </h2>
          <p className="section-subtitle">
            Explore our training floor, strength racks, cardio deck, coaching team, and
            high-energy workout sessions. Click any photo to view full size.
          </p>
        </div>

        <div className="gallery-filters" role="tablist" aria-label="Gallery Categories">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${
                activeCategory === category ? 'filter-pill--active' : ''
              }`}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid reveal">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-item"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Open ${item.title} in larger view`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="gallery-item__img"
                loading="lazy"
              />
              <span className="gallery-item__zoom" aria-hidden="true">
                <Maximize2 size={16} />
              </span>
              <div className="gallery-item__overlay">
                <span className="gallery-item__cat">{item.category}</span>
                <span className="gallery-item__title">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeModal}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={closeModal}
            aria-label="Close image preview"
          >
            <X size={22} />
          </button>

          <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__frame">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="lightbox__img"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--prev"
                    onClick={showPrev}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--next"
                    onClick={showNext}
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox__caption">
              <div>
                <p className="lightbox__caption-cat">{activeItem.category}</p>
                <p className="lightbox__caption-title">{activeItem.title}</p>
              </div>
              <span className="lightbox__counter">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

