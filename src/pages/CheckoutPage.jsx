import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  ShoppingBag,
} from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import JerseyPreview from '../components/JerseyPreview';

export default function CheckoutPage() {
  const { items, itemCount, subtotal, shipping, total, clearCart } = useCart();

  const [form, setForm] = useState({
    teamName: '',
    contactName: '',
    email: '',
    phone: '',
    city: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [preparedOrder, setPreparedOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.teamName.trim()) {
      next.teamName = 'Please enter your team, club, or athlete name.';
    }
    if (!form.contactName.trim()) {
      next.contactName = 'Please enter a contact person.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter a phone number.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number (7–20 digits).';
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your delivery city.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const itemLines = items.map((item, idx) => {
      const customInfo =
        item.isCustom && item.customConfig
          ? ` | Custom: ${[
              item.customConfig.teamName ? `Team="${item.customConfig.teamName}"` : null,
              item.customConfig.playerName ? `Player="${item.customConfig.playerName}"` : null,
              item.customConfig.jerseyNumber ? `#${item.customConfig.jerseyNumber}` : null,
            ]
              .filter(Boolean)
              .join(', ')}`
          : '';
      return `${idx + 1}. ${item.name} — Size: ${item.size}, Colour: ${item.color}, Qty: ${item.quantity} × ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}${customInfo}`;
    });

    const summaryText = [
      `RALLYKIT DEMO / INQUIRY ORDER BRIEF`,
      `===================================`,
      `Team / Athlete: ${form.teamName.trim()}`,
      `Contact Person: ${form.contactName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Delivery City: ${form.city.trim()}`,
      ``,
      `Selected Items (${itemCount}):`,
      ...itemLines,
      ``,
      `Subtotal: ${formatPrice(subtotal)}`,
      `Shipping (Flat): ${formatPrice(shipping)}`,
      `Estimated Total: ${formatPrice(total)}`,
      form.notes.trim() ? `\nNotes:\n${form.notes.trim()}` : '',
      ``,
      `(Frontend inquiry draft — no online payment processed)`,
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    const subject = encodeURIComponent(
      `RALLYKIT Order Inquiry: ${form.teamName.trim()} (${itemCount} items · ${formatPrice(total)})`
    );

    setPreparedOrder({
      text: summaryText,
      mailtoHref: `mailto:teamwear@rallykit.com?subject=${subject}&body=${encodeURIComponent(summaryText)}`,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedOrder) return;
    try {
      await navigator.clipboard.writeText(preparedOrder.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main>
      <section className="rk-page-hero" aria-labelledby="checkout-page-title">
        <div className="rk-container">
          <p className="rk-eyebrow rk-eyebrow--lime">ORDER SUMMARY &amp; INQUIRY CHECKOUT</p>
          <h1 id="checkout-page-title" className="rk-section-title rk-page-hero__title">
            REVIEW YOUR
            <span className="rk-hero__title-accent">TEAM BAG.</span>
          </h1>
          <p className="rk-page-hero__lead">
            Review your selected gear and custom jersey specs below, then prepare a structured order inquiry for our teamwear specialists.
          </p>
        </div>
      </section>

      <section className="rk-checkout">
        <div className="rk-container">
          <div className="rk-checkout__notice" role="note">
            <Info size={18} aria-hidden="true" />
            <span>
              <strong>Demo / Inquiry Flow:</strong> No real payment or card information is collected. Submitting generates an itemized order inquiry ready to email to <code>teamwear@rallykit.com</code>.
            </span>
          </div>

          {items.length === 0 && !preparedOrder ? (
            <div className="rk-checkout__empty">
              <ShoppingBag size={30} aria-hidden="true" />
              <h2>Your shopping bag is empty</h2>
              <p>Add gear from the Starting Lineup or build a custom matchday jersey first.</p>
              <div className="rk-hero__actions" style={{ justifyContent: 'center' }}>
                <Link to="/#collection" className="rk-btn rk-btn--dark">
                  <span>Explore Collection</span>
                </Link>
                <Link to="/#jersey-designer" className="rk-btn rk-btn--lime">
                  <span>Design Custom Jersey</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="rk-checkout__grid">
              {/* Left: Connected Order Summary */}
              <div className="rk-checkout__summary">
                <div className="rk-checkout__card-head">
                  <h2>Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h2>
                  <Link to="/#collection" className="rk-text-link">
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Add More Gear</span>
                  </Link>
                </div>

                <ul className="rk-cart-list">
                  {items.map((item) => (
                    <li key={item.key} className="rk-cart-item">
                      <div className="rk-cart-item__thumb">
                        {item.isCustom && item.customConfig ? (
                          <JerseyPreview
                            styleId={item.customConfig.styleId}
                            colorCombo={item.customConfig.colorCombo}
                            teamName={item.customConfig.teamName}
                            playerName={item.customConfig.playerName}
                            jerseyNumber={item.customConfig.jerseyNumber}
                            side="front"
                            compact
                          />
                        ) : (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="rk-cart-item__img"
                          />
                        )}
                      </div>

                      <div className="rk-cart-item__info">
                        <h3 className="rk-cart-item__name">{item.name}</h3>
                        <p className="rk-cart-item__meta">
                          Size: {item.size} · {item.color} · Qty: {item.quantity}
                        </p>
                        {item.isCustom && item.customConfig && (
                          <p className="rk-cart-item__custom">
                            {[
                              item.customConfig.teamName
                                ? `Team: ${item.customConfig.teamName}`
                                : null,
                              item.customConfig.playerName
                                ? `Name: ${item.customConfig.playerName}`
                                : null,
                              item.customConfig.jerseyNumber
                                ? `#${item.customConfig.jerseyNumber}`
                                : null,
                            ]
                              .filter(Boolean)
                              .join(' · ') || 'Custom silhouette'}
                          </p>
                        )}
                        <div className="rk-checkout__line-price">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="rk-checkout__totals">
                  <div className="rk-drawer__row">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="rk-drawer__row">
                    <span>Shipping (Flat Rate)</span>
                    <span>{formatPrice(shipping)}</span>
                  </div>
                  <div className="rk-drawer__row rk-drawer__row--total">
                    <span>Estimated Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {/* Right: Inquiry Checkout Details */}
              <div className="rk-checkout__form-panel">
                {preparedOrder ? (
                  <div className="rk-form-success" role="status" aria-live="polite">
                    <span className="rk-form-success__badge">
                      <Check size={14} aria-hidden="true" />
                      <span>Inquiry Order Ready</span>
                    </span>
                    <h2 className="rk-form-success__title">
                      YOUR ORDER BRIEF IS PREPARED.
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: '#444440' }}>
                      Send this itemized brief to our teamwear desk via email, or copy it directly. No online payment was processed.
                    </p>

                    <pre className="rk-brief-box">{preparedOrder.text}</pre>

                    <div className="rk-form-success__actions">
                      <a href={preparedOrder.mailtoHref} className="rk-btn rk-btn--lime">
                        <span>Open Email Draft</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        className="rk-btn rk-btn--outline-dark"
                        onClick={handleCopy}
                      >
                        <Copy size={14} aria-hidden="true" />
                        <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                      </button>

                      <button
                        type="button"
                        className="rk-btn rk-btn--dark"
                        onClick={() => {
                          clearCart();
                          setPreparedOrder(null);
                        }}
                      >
                        <span>Clear Bag</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form className="rk-form" onSubmit={handleSubmit} noValidate>
                    <h2 className="rk-checkout__form-title">
                      CONTACT &amp; DISPATCH DETAILS
                    </h2>

                    <div className="rk-form__row">
                      <div className="rk-field">
                        <label htmlFor="chk-team" className="rk-label">
                          Team / Club / Athlete Name *
                        </label>
                        <input
                          id="chk-team"
                          type="text"
                          className={`rk-input ${errors.teamName ? 'rk-input--error' : ''}`}
                          placeholder="e.g. Northside FC"
                          value={form.teamName}
                          onChange={handleChange('teamName')}
                          aria-invalid={Boolean(errors.teamName)}
                        />
                        {errors.teamName && (
                          <span className="rk-error-msg">{errors.teamName}</span>
                        )}
                      </div>

                      <div className="rk-field">
                        <label htmlFor="chk-contact" className="rk-label">
                          Contact Person *
                        </label>
                        <input
                          id="chk-contact"
                          type="text"
                          className={`rk-input ${errors.contactName ? 'rk-input--error' : ''}`}
                          placeholder="Full name"
                          value={form.contactName}
                          onChange={handleChange('contactName')}
                          aria-invalid={Boolean(errors.contactName)}
                        />
                        {errors.contactName && (
                          <span className="rk-error-msg">{errors.contactName}</span>
                        )}
                      </div>
                    </div>

                    <div className="rk-form__row">
                      <div className="rk-field">
                        <label htmlFor="chk-email" className="rk-label">
                          Email *
                        </label>
                        <input
                          id="chk-email"
                          type="email"
                          className={`rk-input ${errors.email ? 'rk-input--error' : ''}`}
                          placeholder="captain@club.com"
                          value={form.email}
                          onChange={handleChange('email')}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <span className="rk-error-msg">{errors.email}</span>
                        )}
                      </div>

                      <div className="rk-field">
                        <label htmlFor="chk-phone" className="rk-label">
                          Phone Number *
                        </label>
                        <input
                          id="chk-phone"
                          type="tel"
                          className={`rk-input ${errors.phone ? 'rk-input--error' : ''}`}
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && (
                          <span className="rk-error-msg">{errors.phone}</span>
                        )}
                      </div>
                    </div>

                    <div className="rk-field">
                      <label htmlFor="chk-city" className="rk-label">
                        Delivery City / Region *
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        className={`rk-input ${errors.city ? 'rk-input--error' : ''}`}
                        placeholder="e.g. Bengaluru, Karnataka"
                        value={form.city}
                        onChange={handleChange('city')}
                        aria-invalid={Boolean(errors.city)}
                      />
                      {errors.city && (
                        <span className="rk-error-msg">{errors.city}</span>
                      )}
                    </div>

                    <div className="rk-field">
                      <label htmlFor="chk-notes" className="rk-label">
                        Additional Sizing or Delivery Notes
                      </label>
                      <textarea
                        id="chk-notes"
                        className="rk-textarea"
                        placeholder="Optional: extra squad sizes, crest artwork notes, or target tournament date"
                        value={form.notes}
                        onChange={handleChange('notes')}
                      />
                    </div>

                    <button
                      type="submit"
                      className="rk-btn rk-btn--lime rk-submit-btn"
                      disabled={items.length === 0}
                    >
                      <span>Prepare Order Inquiry ({formatPrice(total)})</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
