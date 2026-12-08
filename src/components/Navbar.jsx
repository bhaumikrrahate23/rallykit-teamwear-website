import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function useSectionNavigator() {
  const location = useLocation();
  const navigate = useNavigate();

  return (sectionId) => {
    const scrollToEl = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (location.pathname === '/') {
      scrollToEl();
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
  };
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const goToSection = useSectionNavigator();
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleSectionClick = (sectionId) => {
    setMenuOpen(false);
    goToSection(sectionId);
  };

  const handleBuildKit = () => {
    setMenuOpen(false);
    if (location.pathname === '/contact') {
      const formEl = document.getElementById('contact-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/contact');
    }
  };

  return (
    <header className="rk-navbar">
      <div className="rk-container rk-navbar__inner">
        <Link to="/" className="rk-brand" aria-label="RALLYKIT Home">
          <span className="rk-brand__bars" aria-hidden="true">
            <span className="rk-brand__bar" />
            <span className="rk-brand__bar" />
          </span>
          <span className="rk-brand__text">
            <span className="rk-brand__name">RALLYKIT</span>
            <span className="rk-brand__sub">TEAMWEAR</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="rk-nav-links">
            <li>
              <button
                type="button"
                className="rk-nav-link"
                onClick={() => handleSectionClick('collection')}
              >
                Collection
              </button>
            </li>
            <li>
              <button
                type="button"
                className="rk-nav-link"
                onClick={() => handleSectionClick('teamwear')}
              >
                Custom Teamwear
              </button>
            </li>
            <li>
              <Link
                to="/about"
                className={`rk-nav-link ${
                  location.pathname === '/about' ? 'rk-nav-link--active' : ''
                }`}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`rk-nav-link ${
                  location.pathname === '/contact' ? 'rk-nav-link--active' : ''
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="rk-nav-actions">
          <button
            type="button"
            className="rk-bag-btn"
            onClick={openCart}
            aria-label={`Open shopping bag with ${itemCount} items`}
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span className="rk-bag-btn__label">Bag</span>
            <span className="rk-bag-btn__count">{itemCount}</span>
          </button>

          <button
            type="button"
            className="rk-btn rk-btn--lime rk-nav-cta"
            onClick={handleBuildKit}
          >
            <span>Build Your Kit</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="rk-hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`rk-mobile-drawer ${menuOpen ? 'rk-mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="rk-mobile-links">
          <li>
            <button
              type="button"
              className="rk-mobile-link"
              onClick={() => handleSectionClick('collection')}
            >
              <span>Collection</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
          </li>
          <li>
            <button
              type="button"
              className="rk-mobile-link"
              onClick={() => handleSectionClick('teamwear')}
            >
              <span>Custom Teamwear</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
          </li>
          <li>
            <Link
              to="/about"
              className={`rk-mobile-link ${
                location.pathname === '/about' ? 'rk-mobile-link--active' : ''
              }`}
              onClick={() => setMenuOpen(false)}
            >
              <span>About</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`rk-mobile-link ${
                location.pathname === '/contact' ? 'rk-mobile-link--active' : ''
              }`}
              onClick={() => setMenuOpen(false)}
            >
              <span>Contact</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="rk-btn rk-btn--lime"
          style={{ width: '100%' }}
          onClick={handleBuildKit}
        >
          <span>Build Your Kit</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
