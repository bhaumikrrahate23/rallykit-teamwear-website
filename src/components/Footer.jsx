import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Twitter } from 'lucide-react';
import { useSectionNavigator } from './Navbar';

export default function Footer() {
  const goToSection = useSectionNavigator();

  return (
    <footer className="rk-footer">
      <div className="rk-container rk-footer__inner">
        <div className="rk-footer__brand-col">
          <Link to="/" className="rk-brand" aria-label="RALLYKIT Home">
            <span className="rk-brand__bars" aria-hidden="true">
              <span className="rk-brand__bar" />
              <span className="rk-brand__bar" />
            </span>
            <span className="rk-brand__text">
              <span className="rk-brand__name">RALLYKIT</span>
            </span>
          </Link>
          <p className="rk-footer__desc">
            Performance custom teamwear engineered with your club&apos;s identity stitched in.
          </p>
          <a href="mailto:teamwear@rallykit.com" className="rk-footer__email">
            teamwear@rallykit.com
          </a>
        </div>

        <nav className="rk-footer__nav" aria-label="Footer navigation">
          <button
            type="button"
            className="rk-footer__link"
            onClick={() => goToSection('collection')}
          >
            Collection
          </button>
          <button
            type="button"
            className="rk-footer__link"
            onClick={() => goToSection('teamwear')}
          >
            Custom Teamwear
          </button>
          <Link to="/about" className="rk-footer__link">
            About
          </Link>
          <Link to="/contact" className="rk-footer__link">
            Contact
          </Link>
        </nav>

        <div className="rk-footer__right">
          <div className="rk-socials" aria-label="Social links">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="rk-social-btn"
              aria-label="RALLYKIT on Instagram"
            >
              <Instagram size={15} aria-hidden="true" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="rk-social-btn"
              aria-label="RALLYKIT on X"
            >
              <Twitter size={15} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="rk-social-btn"
              aria-label="RALLYKIT on LinkedIn"
            >
              <Linkedin size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="rk-copyright">&copy; 2026 RALLYKIT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
