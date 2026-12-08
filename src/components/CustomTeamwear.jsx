import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import editorialPitchImg from '../assets/editorial-pitch.jpg';
import JerseyDesigner from './JerseyDesigner';

const STEPS = [
  {
    num: '01',
    title: 'Choose Your Gear',
    desc: 'Pick matchday jerseys, sideline track pants, or club caps designed to layer cleanly across matchday, training, and travel.',
  },
  {
    num: '02',
    title: 'Make It Yours',
    desc: 'Apply your club colours, woven or heat-pressed crests, sponsor placements, and individual player names and squad numbers.',
  },
  {
    num: '03',
    title: 'Built for Your Team',
    desc: 'Every run is cut to consistent athletic grading from youth academies to senior first teams, with quick seasonal re-orders.',
  },
];

export default function CustomTeamwear() {
  return (
    <section
      id="teamwear"
      className="rk-teamwear"
      aria-labelledby="teamwear-heading"
    >
      <div className="rk-container">
        <div className="rk-teamwear__grid">
          <div>
            <p className="rk-eyebrow rk-eyebrow--lime">02 / CUSTOM TEAMWEAR</p>
            <h2 id="teamwear-heading" className="rk-section-title rk-teamwear__title">
              YOUR TEAM.
              <span className="rk-teamwear__title-accent">YOUR IDENTITY.</span>
            </h2>
            <p className="rk-teamwear__lead">
              From grassroots clubs to collegiate squads, we turn blank performance silhouettes into unmistakable team uniforms built to endure a full season.
            </p>

            <div className="rk-teamwear__visual">
              <img
                src={editorialPitchImg}
                alt="Matchday football action under stadium floodlights"
                className="rk-teamwear__img"
                loading="lazy"
              />
              <span className="rk-teamwear__badge">PRO-GRADE SUBLIMATION &amp; EMBROIDERY</span>
            </div>

            <Link to="/contact" className="rk-btn rk-btn--lime">
              <span>Build Your Kit</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="rk-steps" role="list" aria-label="Custom teamwear process">
            {STEPS.map((step) => (
              <div key={step.num} className="rk-step" role="listitem">
                <span className="rk-step__num">{step.num}</span>
                <div>
                  <h3 className="rk-step__title">{step.title}</h3>
                  <p className="rk-step__desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <JerseyDesigner />
      </div>
    </section>
  );
}
