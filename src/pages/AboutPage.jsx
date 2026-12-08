import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import editorialTrackImg from '../assets/editorial-track.jpg';
import HighlightStrip from '../components/HighlightStrip';
import { useSectionNavigator } from '../components/Navbar';

const PILLARS = [
  {
    num: '01',
    title: 'Match-Grade Breathability',
    desc: 'Every jersey is knit from lightweight micro-mesh yarns that pull heat and moisture away from the skin across ninety minutes of play.',
  },
  {
    num: '02',
    title: 'True-Tone Sublimation & Crests',
    desc: 'Club palettes are colour-matched to Pantone references and locked into the fibre so stripes, sponsor marks, and crests never crack or peel.',
  },
  {
    num: '03',
    title: 'Squad-Wide Grading',
    desc: 'Consistent athletic patterns spanning youth, women’s, and men’s cuts from XS to 3XL ensure every player steps out in unified form.',
  },
  {
    num: '04',
    title: 'Built for Season Re-Orders',
    desc: 'Your team pattern archive stays on file, making mid-season single-player kit additions effortless without minimum batch headaches.',
  },
];

export default function AboutPage() {
  const goToSection = useSectionNavigator();

  return (
    <main>
      <section className="rk-page-hero" aria-labelledby="about-page-title">
        <div className="rk-container">
          <p className="rk-eyebrow rk-eyebrow--lime">ABOUT RALLYKIT</p>
          <h1 id="about-page-title" className="rk-section-title rk-page-hero__title">
            ONE TEAM.
            <span className="rk-hero__title-accent">ONE IDENTITY.</span>
          </h1>
          <p className="rk-page-hero__lead">
            RALLYKIT was founded to give every club—from weekend five-a-side squads to national academies—access to the same silhouette discipline, fabric engineering, and custom identity found in pro locker rooms.
          </p>
        </div>
      </section>

      <HighlightStrip />

      <section className="rk-about-pillars" aria-labelledby="philosophy-heading">
        <div className="rk-container">
          <div className="rk-about__grid" style={{ marginBottom: '3.5rem' }}>
            <div>
              <p className="rk-eyebrow rk-eyebrow--dark">OUR PHILOSOPHY</p>
              <h2 id="philosophy-heading" className="rk-section-title rk-about__title">
                BUILT TO BELONG ON MATCHDAY.
              </h2>
            </div>
            <div>
              <p className="rk-about__text">
                Generic catalogue jerseys strip away what makes a club feel like its own community. We build every RALLYKIT garment around a cohesive visual system—pairing clean technical cuts with bespoke club colours, woven badges, and tailored squad numbering.
              </p>
              <p className="rk-about__text" style={{ marginBottom: 0 }}>
                Whether you are outfitting a 12-player tournament roster or a multi-tier athletic programme, our production line keeps tolerances tight and delivery predictable.
              </p>
            </div>
          </div>

          <div
            style={{
              aspectRatio: '21 / 9',
              overflow: 'hidden',
              border: '1px solid rgba(17,17,17,0.14)',
              marginBottom: '3.5rem',
            }}
          >
            <img
              src={editorialTrackImg}
              alt="Monochrome athletic track lanes 1, 2, and 3 at starting line"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 60%' }}
            />
          </div>

          <p className="rk-eyebrow rk-eyebrow--dark">QUALITY STANDARDS</p>
          <h2 className="rk-section-title rk-about__title">
            ENGINEERED IN EVERY STITCH.
          </h2>

          <div className="rk-pillar-grid">
            {PILLARS.map((pillar) => (
              <article key={pillar.num} className="rk-pillar-card">
                <span className="rk-pillar-card__num">{pillar.num}</span>
                <h3 className="rk-pillar-card__title">{pillar.title}</h3>
                <p className="rk-pillar-card__desc">{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rk-stats-band" aria-label="RALLYKIT production benchmarks">
        <div className="rk-container rk-stats-grid">
          <div>
            <div className="rk-stat__val">14–21 DAYS</div>
            <div className="rk-stat__label">Typical custom squad production turnaround from artwork sign-off</div>
          </div>
          <div>
            <div className="rk-stat__val">10+ UNITS</div>
            <div className="rk-stat__label">Accessible minimum order quantity for custom-dyed team kits</div>
          </div>
          <div>
            <div className="rk-stat__val">XS – 3XL</div>
            <div className="rk-stat__label">Inclusive athletic sizing across jerseys, track pants, and travel layers</div>
          </div>
        </div>
      </section>

      <section className="rk-about" aria-label="Next steps">
        <div className="rk-container rk-about__grid">
          <div>
            <p className="rk-eyebrow rk-eyebrow--dark">READY FOR KICKOFF</p>
            <h2 className="rk-section-title rk-about__title">
              START YOUR SQUAD KIT.
            </h2>
          </div>
          <div className="rk-hero__actions">
            <Link to="/contact" className="rk-btn rk-btn--lime">
              <span>Build Your Kit</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="rk-btn rk-btn--outline-dark"
              onClick={() => goToSection('collection')}
            >
              <span>Explore Starting Lineup</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
