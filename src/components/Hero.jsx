import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import heroAthletesImg from '../assets/hero-athletes.jpg';
import heroTeamwearVideo from '../assets/hero-teamwear.mp4';
import { useSectionNavigator } from './Navbar';

export default function Hero() {
  const goToSection = useSectionNavigator();
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const showStaticFallback = videoFailed || prefersReducedMotion;

  return (
    <section className="rk-hero" aria-labelledby="hero-heading">
      <div className="rk-hero__media" aria-hidden="true">
        <div className="rk-hero__img-wrap">
          {showStaticFallback ? (
            <img
              src={heroAthletesImg}
              alt=""
              className="rk-hero__img"
            />
          ) : (
            <video
              src={heroTeamwearVideo}
              poster={heroAthletesImg}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onError={() => setVideoFailed(true)}
              className="rk-hero__img"
            />
          )}
        </div>
        <div className="rk-hero__overlay" />
      </div>

      <div className="rk-container">
        <div className="rk-hero__content">
          <p className="rk-eyebrow rk-eyebrow--lime">
            <span className="rk-hero__dot" aria-hidden="true" />
            <span>CUSTOM TEAMWEAR / EST. FOR THE GAME</span>
          </p>

          <h1 id="hero-heading" className="rk-hero__title">
            BUILT FOR
            <span className="rk-hero__title-accent">YOUR TEAM.</span>
          </h1>

          <p className="rk-hero__desc">
            Performance apparel with your team&apos;s identity stitched in. Made to play. Made to belong.
          </p>

          <div className="rk-hero__actions">
            <button
              type="button"
              className="rk-btn rk-btn--lime"
              onClick={() => goToSection('collection')}
            >
              <span>Explore Collection</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="rk-btn rk-btn--outline-light"
              onClick={() => goToSection('teamwear')}
            >
              <span>Custom Teamwear</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
