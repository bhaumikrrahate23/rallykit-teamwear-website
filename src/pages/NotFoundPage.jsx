import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="rk-not-found">
      <div className="rk-container">
        <p className="rk-eyebrow rk-eyebrow--lime">OUT OF BOUNDS</p>
        <h1 className="rk-not-found__code">404</h1>
        <h2 className="rk-section-title rk-page-hero__title" style={{ marginBottom: '1rem' }}>
          PAGE NOT FOUND.
        </h2>
        <p className="rk-hero__desc">
          The page you&apos;re looking for isn&apos;t on the team sheet. Head back to the starting lineup or start a custom kit brief.
        </p>
        <div className="rk-hero__actions">
          <Link to="/" className="rk-btn rk-btn--lime">
            <span>Back to Home</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="rk-btn rk-btn--outline-light">
            <span>Build Your Kit</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
