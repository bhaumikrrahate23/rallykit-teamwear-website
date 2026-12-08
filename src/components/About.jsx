import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="rk-about" aria-labelledby="about-heading">
      <div className="rk-container rk-about__grid">
        <div>
          <p className="rk-eyebrow rk-eyebrow--dark">03 / ABOUT RALLYKIT</p>
          <h2 id="about-heading" className="rk-section-title rk-about__title">
            ONE TEAM.
            <br />
            ONE IDENTITY.
          </h2>
        </div>

        <div>
          <p className="rk-about__text">
            RALLYKIT is built around a simple idea: your kit should look like your team, not everyone else&apos;s. We bring match-ready silhouettes, club colours and individual player details together in one cohesive team wardrobe.
          </p>
          <Link to="/about" className="rk-text-link">
            <span>Read Our Brand Story</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
