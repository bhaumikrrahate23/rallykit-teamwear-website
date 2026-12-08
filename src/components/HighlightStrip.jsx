import { Sparkles } from 'lucide-react';

const HIGHLIGHTS = [
  'PERFORMANCE ENGINEERED.',
  'YOUR COLOURS. YOUR CREST.',
  'MADE FOR THE WHOLE SQUAD.',
];

export default function HighlightStrip() {
  return (
    <section className="rk-strip" aria-label="Brand highlights">
      <div className="rk-container rk-strip__inner">
        {HIGHLIGHTS.map((item) => (
          <div key={item} className="rk-strip__item">
            <Sparkles size={13} strokeWidth={2.5} aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
