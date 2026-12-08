import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin, Mail, Twitter } from 'lucide-react';
import { useSectionNavigator } from './Navbar';

export default function Footer() {
  const goToSection = useSectionNavigator();

  return (
    <footer className="rk-footer">
      <div className="rk-container">
        <div className="rk-footer__grid">
          <div className="rk-footer__brand-col">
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

            <p className="rk-footer__desc">
              Performance apparel with your team&apos;s identity stitched in. Built for individual athletes, clubs, and full squads.
            </p>

            <button
              type="button"
              className="rk-btn rk-btn--lime rk-footer__cta"
              onClick={() => goToSection('jersey-designer')}
            >
              <span>Customize a Jersey</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="rk-footer__col">
            <h3 className="rk-footer__heading">SHOP</h3>
            <ul className="rk-footer__list">
              <li>
                <button
                  type="button"
                  className="rk-footer__link"
                  onClick={() => goToSection('collection')}
                >
                  All Gear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="rk-footer__link"
                  onClick={() => goToSection('collection')}
                >
                  Matchday Jerseys
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="rk-footer__link"
                  onClick={() => goToSection('collection')}
                >
                  Sideline Track Pants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="rk-footer__link"
                  onClick={() => goToSection('collection')}
                >
                  Club Caps
                </button>
              </li>
            </ul>
          </div>

          <div className="rk-footer__col">
            <h3 className="rk-footer__heading">COMPANY</h3>
            <ul className="rk-footer__list">
              <li>
                <button
                  type="button"
                  className="rk-footer__link"
                  onClick={() => goToSection('teamwear')}
                >
                  Custom Teamwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="rk-footer__link"
                  onClick={() => goToSection('jersey-designer')}
                >
                  Custom Jersey Builder
                </button>
              </li>
              <li>
                <Link to="/about" className="rk-footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="rk-footer__link">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>

          <div className="rk-footer__col">
            <h3 className="rk-footer__heading">CONTACT</h3>
            <ul className="rk-footer__list">
              <li>
                <a href="mailto:teamwear@rallykit.com" className="rk-footer__contact-row">
                  <Mail size={14} aria-hidden="true" />
                  <span>teamwear@rallykit.com</span>
                </a>
              </li>
              <li>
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
              </li>
            </ul>
          </div>
        </div>

        <div className="rk-footer__bottom">
          <p className="rk-copyright">&copy; 2026 RALLYKIT. All rights reserved.</p>
          <p className="rk-footer__tagline">
            CUSTOM JERSEYS · XS TO XXL · BUILT FOR YOUR TEAM
          </p>
        </div>
      </div>
    </footer>
  );
}
