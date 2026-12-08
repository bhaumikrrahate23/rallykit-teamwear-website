import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Clock,
  Layers,
} from 'lucide-react';

const SPORT_OPTIONS = [
  'Football / Soccer',
  'Basketball',
  'Running & Athletics',
  'Cricket',
  'Rugby',
  'Esports / Club',
  'Other Team Sport',
];

const PRODUCT_OPTIONS = [
  'Matchday Jersey',
  'Sideline Track Pant',
  'Club Cap',
  'Full Squad Bundle',
];

const INITIAL_FORM = {
  teamName: '',
  fullName: '',
  email: '',
  phone: '',
  sportType: 'Football / Soccer',
  productType: 'Matchday Jersey',
  quantity: '15',
  preferredColors: '',
  personalisation: '',
  kitDetails: '',
};

export default function Contact({ prefill = null }) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    ...(prefill || {}),
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      prefill &&
      (prefill.productType ||
        prefill.preferredColors ||
        prefill.personalisation ||
        prefill.kitDetails)
    ) {
      setForm((prev) => ({
        ...prev,
        productType: prefill.productType || prev.productType,
        preferredColors: prefill.preferredColors || prev.preferredColors,
        personalisation: prefill.personalisation || prev.personalisation,
        kitDetails: prefill.kitDetails || prev.kitDetails,
      }));
      setSubmittedBrief(null);
    }
  }, [prefill]);

  const validate = () => {
    const nextErrors = {};
    if (!form.teamName.trim()) {
      nextErrors.teamName = 'Please enter your team or club name.';
    }
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter a contact name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      nextErrors.phone = 'Please enter a phone number.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number (7–20 digits).';
    }
    if (!form.sportType.trim()) {
      nextErrors.sportType = 'Please select your sport or team type.';
    }
    const qty = Number(form.quantity);
    if (!form.quantity || Number.isNaN(qty) || qty < 1 || !Number.isInteger(qty)) {
      nextErrors.quantity = 'Enter a whole quantity of at least 1.';
    }
    if (!form.preferredColors.trim()) {
      nextErrors.preferredColors = 'Specify your club or preferred colours.';
    }
    if (!form.kitDetails.trim() || form.kitDetails.trim().length < 10) {
      nextErrors.kitDetails = 'Add at least 10 characters about crest, sizing, or timeline.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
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
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const briefText = [
        `RALLYKIT CUSTOM TEAMWEAR INQUIRY`,
        `--------------------------------`,
        `Team / Club: ${form.teamName.trim()}`,
        `Contact Name: ${form.fullName.trim()}`,
        `Email: ${form.email.trim()}`,
        `Phone: ${form.phone.trim()}`,
        `Sport / Team Type: ${form.sportType}`,
        `Product Selection: ${form.productType}`,
        `Estimated Quantity: ${form.quantity} units`,
        `Preferred Colours: ${form.preferredColors.trim()}`,
        form.personalisation.trim()
          ? `Personalisation Requirements: ${form.personalisation.trim()}`
          : null,
        ``,
        `Kit Details & Timeline:`,
        `${form.kitDetails.trim()}`,
      ]
        .filter((line) => line !== null)
        .join('\n');

      const subject = encodeURIComponent(
        `Custom Kit Brief: ${form.teamName.trim()} — ${form.productType} (${form.quantity} units)`
      );
      const body = encodeURIComponent(briefText);

      setSubmittedBrief({
        text: briefText,
        mailtoHref: `mailto:teamwear@rallykit.com?subject=${subject}&body=${body}`,
      });
      setSubmitting(false);
      setCopied(false);
    }, 300);
  };

  const handleCopy = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="rk-contact"
      aria-labelledby="contact-heading"
    >
      <div className="rk-container rk-contact__grid">
        <div>
          <p className="rk-eyebrow rk-eyebrow--dark">04 / CONTACT</p>
          <h2 id="contact-heading" className="rk-section-title rk-contact__title">
            LET&apos;S TALK KIT.
          </h2>
          <p className="rk-contact__lead">
            Build a brief for your custom order. Submitting prepares a structured email inquiry draft ready to send directly to our teamwear specialists without storing your data on a server.
          </p>

          <div className="rk-contact__meta">
            <div className="rk-contact__meta-row">
              <Mail size={16} aria-hidden="true" />
              <span>teamwear@rallykit.com</span>
            </div>
            <div className="rk-contact__meta-row">
              <Clock size={16} aria-hidden="true" />
              <span>Mockups &amp; quotes prepared within 24 hours</span>
            </div>
            <div className="rk-contact__meta-row">
              <Layers size={16} aria-hidden="true" />
              <span>Custom squad orders starting from 10+ pieces</span>
            </div>
          </div>
        </div>

        <div id="contact-form">
          {submittedBrief ? (
            <div className="rk-form-success" role="status" aria-live="polite">
              <span className="rk-form-success__badge">
                <Check size={14} aria-hidden="true" />
                <span>Brief Prepared</span>
              </span>
              <h3 className="rk-form-success__title">
                YOUR TEAM BRIEF IS READY TO SEND.
              </h3>
              <p style={{ margin: 0, fontSize: '0.92rem', color: '#444440' }}>
                Launch your default email client with everything pre-addressed, or copy the brief below.
              </p>

              <pre className="rk-brief-box">{submittedBrief.text}</pre>

              <div className="rk-form-success__actions">
                <a href={submittedBrief.mailtoHref} className="rk-btn rk-btn--lime">
                  <span>Open Email Draft</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className="rk-btn rk-btn--outline-dark"
                  onClick={handleCopy}
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>{copied ? 'Copied Brief' : 'Copy Brief'}</span>
                </button>

                <button
                  type="button"
                  className="rk-btn rk-btn--dark"
                  onClick={() => setSubmittedBrief(null)}
                >
                  <span>Edit Inquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form className="rk-form" onSubmit={handleSubmit} noValidate>
              <div className="rk-form__row">
                <div className="rk-field">
                  <label htmlFor="rk-team-name" className="rk-label">
                    Team name *
                  </label>
                  <input
                    id="rk-team-name"
                    type="text"
                    className={`rk-input ${errors.teamName ? 'rk-input--error' : ''}`}
                    placeholder="e.g. Northside FC"
                    value={form.teamName}
                    onChange={handleChange('teamName')}
                    aria-invalid={Boolean(errors.teamName)}
                    aria-describedby={errors.teamName ? 'err-team-name' : undefined}
                  />
                  {errors.teamName && (
                    <span id="err-team-name" className="rk-error-msg">
                      {errors.teamName}
                    </span>
                  )}
                </div>

                <div className="rk-field">
                  <label htmlFor="rk-full-name" className="rk-label">
                    Full name *
                  </label>
                  <input
                    id="rk-full-name"
                    type="text"
                    className={`rk-input ${errors.fullName ? 'rk-input--error' : ''}`}
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={handleChange('fullName')}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'err-full-name' : undefined}
                  />
                  {errors.fullName && (
                    <span id="err-full-name" className="rk-error-msg">
                      {errors.fullName}
                    </span>
                  )}
                </div>
              </div>

              <div className="rk-form__row">
                <div className="rk-field">
                  <label htmlFor="rk-email" className="rk-label">
                    Email *
                  </label>
                  <input
                    id="rk-email"
                    type="email"
                    className={`rk-input ${errors.email ? 'rk-input--error' : ''}`}
                    placeholder="captain@club.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="rk-error-msg">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="rk-field">
                  <label htmlFor="rk-phone" className="rk-label">
                    Phone *
                  </label>
                  <input
                    id="rk-phone"
                    type="tel"
                    className={`rk-input ${errors.phone ? 'rk-input--error' : ''}`}
                    placeholder="+1 555 234 5678"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="err-phone" className="rk-error-msg">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="rk-form__row">
                <div className="rk-field">
                  <label htmlFor="rk-sport" className="rk-label">
                    Sport / team type *
                  </label>
                  <select
                    id="rk-sport"
                    className={`rk-select ${errors.sportType ? 'rk-input--error' : ''}`}
                    value={form.sportType}
                    onChange={handleChange('sportType')}
                  >
                    {SPORT_OPTIONS.map((sport) => (
                      <option key={sport} value={sport}>
                        {sport}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rk-field">
                  <label htmlFor="rk-product" className="rk-label">
                    Product type *
                  </label>
                  <select
                    id="rk-product"
                    className="rk-select"
                    value={form.productType}
                    onChange={handleChange('productType')}
                  >
                    {PRODUCT_OPTIONS.map((prod) => (
                      <option key={prod} value={prod}>
                        {prod}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rk-form__row">
                <div className="rk-field">
                  <label htmlFor="rk-qty" className="rk-label">
                    Quantity *
                  </label>
                  <input
                    id="rk-qty"
                    type="number"
                    min="1"
                    className={`rk-input ${errors.quantity ? 'rk-input--error' : ''}`}
                    value={form.quantity}
                    onChange={handleChange('quantity')}
                    aria-invalid={Boolean(errors.quantity)}
                    aria-describedby={errors.quantity ? 'err-qty' : undefined}
                  />
                  {errors.quantity && (
                    <span id="err-qty" className="rk-error-msg">
                      {errors.quantity}
                    </span>
                  )}
                </div>

                <div className="rk-field">
                  <label htmlFor="rk-colors" className="rk-label">
                    Preferred colours *
                  </label>
                  <input
                    id="rk-colors"
                    type="text"
                    className={`rk-input ${errors.preferredColors ? 'rk-input--error' : ''}`}
                    placeholder="e.g. Obsidian Black & Volt Lime"
                    value={form.preferredColors}
                    onChange={handleChange('preferredColors')}
                    aria-invalid={Boolean(errors.preferredColors)}
                    aria-describedby={errors.preferredColors ? 'err-colors' : undefined}
                  />
                  {errors.preferredColors && (
                    <span id="err-colors" className="rk-error-msg">
                      {errors.preferredColors}
                    </span>
                  )}
                </div>
              </div>

              <div className="rk-field">
                <label htmlFor="rk-personalisation" className="rk-label">
                  Personalisation requirements
                </label>
                <input
                  id="rk-personalisation"
                  type="text"
                  className="rk-input"
                  placeholder="e.g. Woven crest, player names & squad numbers (1–25)"
                  value={form.personalisation}
                  onChange={handleChange('personalisation')}
                />
              </div>

              <div className="rk-field">
                <label htmlFor="rk-details" className="rk-label">
                  Additional message &amp; kit details *
                </label>
                <textarea
                  id="rk-details"
                  className={`rk-textarea ${errors.kitDetails ? 'rk-input--error' : ''}`}
                  placeholder="Gear mix, crest placement, numbering, and target match date"
                  value={form.kitDetails}
                  onChange={handleChange('kitDetails')}
                  aria-invalid={Boolean(errors.kitDetails)}
                  aria-describedby={errors.kitDetails ? 'err-details' : undefined}
                />
                {errors.kitDetails && (
                  <span id="err-details" className="rk-error-msg">
                    {errors.kitDetails}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="rk-btn rk-btn--dark rk-submit-btn"
                disabled={submitting}
              >
                <span>{submitting ? 'Preparing Brief...' : 'Prepare Inquiry'}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
