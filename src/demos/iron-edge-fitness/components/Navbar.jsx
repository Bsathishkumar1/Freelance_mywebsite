import { useEffect, useState } from 'react';
import { ArrowRight, Dumbbell, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../../../data/gymData';

/**
 * Sticky top navigation bar with active section tracking and mobile drawer.
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 120;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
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

          <nav className="navbar__links" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__link ${
                  activeId === link.id ? 'navbar__link--active' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a href="#membership" className="btn btn-primary navbar__cta">
              Join Now
              <ArrowRight size={16} />
            </a>
            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__links" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="mobile-menu__link"
              onClick={handleNavClick}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>{link.label}</span>
              <ArrowRight size={18} />
            </a>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <a
            href="#membership"
            className="btn btn-primary"
            onClick={handleNavClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            Join Now â€” From {SITE_CONFIG.startingPrice}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </>
  );
}

