import { useMemo } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import Contact from '../components/Contact';

export default function ContactPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const prefill = useMemo(() => {
    const statePrefill = location.state?.prefill;
    if (statePrefill) {
      return statePrefill;
    }

    const product = searchParams.get('product');
    const color = searchParams.get('color');
    const size = searchParams.get('size');

    if (!product && !color && !size) {
      return null;
    }

    return {
      productType: product || 'Matchday Jersey',
      preferredColors: color || '',
      personalisation: size ? `Sample fit ${size}, custom crest & numbering` : '',
      kitDetails: product
        ? `Interested in ${product}${size ? ` (sample fit ${size}` : ''}${
            color ? `, colourway ${color}` : ''
          }${size || color ? ')' : ''}. Please share crest & numbering options.`
        : '',
    };
  }, [location.state, searchParams]);

  return (
    <main>
      <section className="rk-page-hero" aria-labelledby="contact-page-title">
        <div className="rk-container">
          <p className="rk-eyebrow rk-eyebrow--lime">CUSTOM TEAMWEAR ORDERS</p>
          <h1 id="contact-page-title" className="rk-section-title rk-page-hero__title">
            BUILD YOUR
            <span className="rk-hero__title-accent">SQUAD BRIEF.</span>
          </h1>
          <p className="rk-page-hero__lead">
            Share your team roster size, preferred gear silhouettes, and club colours. We&apos;ll prepare an instant email brief ready to send to our kit specialists.
          </p>
        </div>
      </section>

      <Contact prefill={prefill} />
    </main>
  );
}
