import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Columns2, Plus, RotateCcw } from 'lucide-react';
import {
  CUSTOM_JERSEY_BASE_PRICE,
  CUSTOM_PERSONALISATION_FEE,
  JERSEY_ACCENT_COLORS,
  JERSEY_PATTERNS,
  JERSEY_PRIMARY_COLORS,
  JERSEY_SECONDARY_COLORS,
  JERSEY_SIZES,
  JERSEY_SLEEVES,
  SHIPPING_FEE,
  formatPrice,
} from '../data/products';
import { useCart } from '../context/CartContext';
import JerseyPreview from './JerseyPreview';

const DEFAULT_DESIGN = {
  patternId: JERSEY_PATTERNS[0].id,
  sleeveStyle: JERSEY_SLEEVES[1].id, // Raglan Cut
  primaryId: JERSEY_PRIMARY_COLORS[0].id, // Obsidian
  secondaryId: JERSEY_SECONDARY_COLORS[0].id, // Volt Lime
  accentId: JERSEY_ACCENT_COLORS[0].id, // Volt Lime
  teamName: 'RALLYKIT FC',
  playerName: 'MERCER',
  jerseyNumber: '10',
  size: 'M',
};

function PatternThumb({ patternId }) {
  return (
    <svg viewBox="0 0 40 40" className="rk-atelier__pat-svg" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" fill="#1E1E1C" stroke="rgba(255,255,255,0.16)" />
      {patternId === 'apex-chevron' && (
        <g>
          <polygon points="4,22 20,30 36,22 36,27 20,35 4,27" fill="#D7FF38" />
        </g>
      )}
      {patternId === 'velocity-split' && (
        <g>
          <polygon points="2,2 18,2 2,26" fill="#D7FF38" opacity="0.85" />
          <polygon points="2,28 38,14 38,18 2,32" fill="#F5F4F0" />
        </g>
      )}
      {patternId === 'heritage-vertical' && (
        <g>
          <rect x="11" y="2" width="5" height="36" fill="#D7FF38" />
          <rect x="24" y="2" width="5" height="36" fill="#D7FF38" />
        </g>
      )}
      {patternId === 'contour-horizon' && (
        <g>
          <rect x="2" y="22" width="36" height="16" fill="#D7FF38" opacity="0.45" />
          <rect x="2" y="20" width="36" height="3" fill="#D7FF38" />
        </g>
      )}
      {patternId === 'minimal-pro' && (
        <g>
          <rect x="3" y="6" width="3" height="28" fill="#D7FF38" />
          <rect x="34" y="6" width="3" height="28" fill="#D7FF38" />
          <rect x="3" y="33" width="34" height="3" fill="#F5F4F0" />
        </g>
      )}
    </svg>
  );
}

export default function JerseyDesigner() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [design, setDesign] = useState(DEFAULT_DESIGN);
  const [viewMode, setViewMode] = useState('front'); // 'front' | 'back' | 'split'

  const activePattern =
    JERSEY_PATTERNS.find((p) => p.id === design.patternId) || JERSEY_PATTERNS[0];
  const activeSleeve =
    JERSEY_SLEEVES.find((s) => s.id === design.sleeveStyle) || JERSEY_SLEEVES[0];
  const primaryColor =
    JERSEY_PRIMARY_COLORS.find((c) => c.id === design.primaryId) ||
    JERSEY_PRIMARY_COLORS[0];
  const secondaryColor =
    JERSEY_SECONDARY_COLORS.find((c) => c.id === design.secondaryId) ||
    JERSEY_SECONDARY_COLORS[0];
  const accentColor =
    JERSEY_ACCENT_COLORS.find((c) => c.id === design.accentId) ||
    JERSEY_ACCENT_COLORS[0];

  const hasPersonalisation = Boolean(
    design.teamName.trim() || design.playerName.trim() || design.jerseyNumber.trim()
  );
  const personalisationFee = hasPersonalisation ? CUSTOM_PERSONALISATION_FEE : 0;
  const unitPrice = CUSTOM_JERSEY_BASE_PRICE + personalisationFee;

  const colorLabel = `${primaryColor.name} / ${secondaryColor.name} (${accentColor.name} Trim)`;

  const handleNumberChange = (e) => {
    const cleaned = e.target.value.replace(/[^0-9]/g, '').slice(0, 2);
    setDesign((prev) => ({ ...prev, jerseyNumber: cleaned }));
  };

  const handleReset = () => {
    setDesign(DEFAULT_DESIGN);
    setViewMode('front');
  };

  const handleAddCustomJersey = () => {
    addToCart({
      productId: 'custom-matchday-jersey',
      name: `Custom Jersey — ${activePattern.label}`,
      category: 'Custom Teamwear',
      price: unitPrice,
      color: colorLabel,
      size: design.size,
      quantity: 1,
      isCustom: true,
      customConfig: {
        styleId: `${activePattern.id}::${activeSleeve.id}`,
        patternId: activePattern.id,
        sleeveStyle: activeSleeve.id,
        colorComboId: `${primaryColor.id}-${secondaryColor.id}-${accentColor.id}`,
        colorCombo: {
          primary: primaryColor.hex,
          secondary: secondaryColor.hex,
          accent: accentColor.hex,
          label: colorLabel,
        },
        teamName: design.teamName.trim(),
        playerName: design.playerName.trim(),
        jerseyNumber: design.jerseyNumber.trim(),
      },
    });
  };

  const handleAskCustom = () => {
    const details = [
      `RALLYKIT Custom Jersey Specification:`,
      `- Pattern: ${activePattern.label}`,
      `- Sleeve Cut: ${activeSleeve.label}`,
      `- Primary Colour: ${primaryColor.name}`,
      `- Secondary Colour: ${secondaryColor.name}`,
      `- Accent Trim: ${accentColor.name}`,
      `- Sample Size: ${design.size}`,
      design.teamName.trim() ? `- Team Name: ${design.teamName.trim()}` : null,
      design.playerName.trim() ? `- Player Name: ${design.playerName.trim()}` : null,
      design.jerseyNumber.trim() ? `- Jersey Number: #${design.jerseyNumber.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const personalisationSummary = [
      design.teamName.trim() ? `Team "${design.teamName.trim()}"` : null,
      design.playerName.trim() ? `Player "${design.playerName.trim()}"` : null,
      design.jerseyNumber.trim() ? `#${design.jerseyNumber.trim()}` : null,
    ]
      .filter(Boolean)
      .join(', ');

    navigate('/contact', {
      state: {
        prefill: {
          productType: 'Matchday Jersey',
          preferredColors: colorLabel,
          personalisation:
            personalisationSummary || `${activePattern.label} (${activeSleeve.label})`,
          kitDetails: details,
        },
      },
    });
  };

  return (
    <div id="jersey-designer" className="rk-atelier">
      <div className="rk-atelier__header">
        <div>
          <p className="rk-eyebrow rk-eyebrow--lime" style={{ marginBottom: '0.35rem' }}>
            RALLYKIT KIT ATELIER // BESPOKE STUDIO
          </p>
          <h3 className="rk-section-title rk-atelier__title">
            ARCHITECT YOUR MATCHDAY JERSEY
          </h3>
        </div>

        <button
          type="button"
          className="rk-atelier__reset"
          onClick={handleReset}
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset Design</span>
        </button>
      </div>

      <div className="rk-atelier__workspace">
        {/* LEFT: ARCHITECTURAL LIGHTBOX STAGE */}
        <div className="rk-atelier__stage">
          <div className="rk-atelier__stage-top">
            <span className="rk-atelier__spec-tag">
              SPEC // {activePattern.label.toUpperCase()} · {activeSleeve.label.toUpperCase()}
            </span>

            <div className="rk-atelier__view-tabs" role="group" aria-label="Jersey preview angle">
              {[
                { id: 'front', label: 'Front' },
                { id: 'back', label: 'Back' },
                { id: 'split', label: 'Split View' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`rk-atelier__view-btn ${
                    viewMode === tab.id ? 'rk-atelier__view-btn--active' : ''
                  }`}
                  aria-pressed={viewMode === tab.id}
                  onClick={() => setViewMode(tab.id)}
                >
                  {tab.id === 'split' && <Columns2 size={13} aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className={`rk-atelier__canvas ${
              viewMode === 'split' ? 'rk-atelier__canvas--split' : ''
            }`}
          >
            {viewMode === 'split' ? (
              <>
                <div className="rk-atelier__split-pane">
                  <span className="rk-atelier__pane-tag">FRONT</span>
                  <JerseyPreview
                    patternId={design.patternId}
                    sleeveStyle={design.sleeveStyle}
                    primaryColor={primaryColor.hex}
                    secondaryColor={secondaryColor.hex}
                    accentColor={accentColor.hex}
                    teamName={design.teamName}
                    playerName={design.playerName}
                    jerseyNumber={design.jerseyNumber}
                    side="front"
                  />
                </div>
                <div className="rk-atelier__split-pane">
                  <span className="rk-atelier__pane-tag">BACK</span>
                  <JerseyPreview
                    patternId={design.patternId}
                    sleeveStyle={design.sleeveStyle}
                    primaryColor={primaryColor.hex}
                    secondaryColor={secondaryColor.hex}
                    accentColor={accentColor.hex}
                    teamName={design.teamName}
                    playerName={design.playerName}
                    jerseyNumber={design.jerseyNumber}
                    side="back"
                  />
                </div>
              </>
            ) : (
              <JerseyPreview
                patternId={design.patternId}
                sleeveStyle={design.sleeveStyle}
                primaryColor={primaryColor.hex}
                secondaryColor={secondaryColor.hex}
                accentColor={accentColor.hex}
                teamName={design.teamName}
                playerName={design.playerName}
                jerseyNumber={design.jerseyNumber}
                side={viewMode}
              />
            )}
          </div>

          <div className="rk-atelier__spec-strip">
            <div className="rk-atelier__spec-cell">
              <span>PATTERN</span>
              <strong>{activePattern.label}</strong>
            </div>
            <div className="rk-atelier__spec-cell">
              <span>SLEEVE CUT</span>
              <strong>{activeSleeve.label}</strong>
            </div>
            <div className="rk-atelier__spec-cell">
              <span>SIZE</span>
              <strong>{design.size}</strong>
            </div>
            <div className="rk-atelier__spec-cell">
              <span>UNIT PRICE</span>
              <strong>{formatPrice(unitPrice)}</strong>
            </div>
          </div>
        </div>

        {/* RIGHT: STUDIO CONTROL CONSOLE */}
        <div className="rk-atelier__console">
          {/* 1. Pattern Templates */}
          <div className="rk-atelier__section">
            <div className="rk-atelier__section-head">
              <span className="rk-atelier__step">01</span>
              <span className="rk-atelier__label">PATTERN TEMPLATE</span>
            </div>
            <div className="rk-atelier__pattern-grid" role="group" aria-label="Jersey pattern">
              {JERSEY_PATTERNS.map((pat) => {
                const isSelected = design.patternId === pat.id;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    className={`rk-atelier__pat-card ${
                      isSelected ? 'rk-atelier__pat-card--active' : ''
                    }`}
                    aria-pressed={isSelected}
                    onClick={() =>
                      setDesign((prev) => ({ ...prev, patternId: pat.id }))
                    }
                  >
                    <PatternThumb patternId={pat.id} />
                    <span>{pat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Sleeve Silhouette */}
          <div className="rk-atelier__section">
            <div className="rk-atelier__section-head">
              <span className="rk-atelier__step">02</span>
              <span className="rk-atelier__label">SLEEVE SILHOUETTE</span>
            </div>
            <div className="rk-atelier__seg-row" role="group" aria-label="Sleeve style">
              {JERSEY_SLEEVES.map((sleeve) => {
                const isSelected = design.sleeveStyle === sleeve.id;
                return (
                  <button
                    key={sleeve.id}
                    type="button"
                    className={`rk-atelier__seg-btn ${
                      isSelected ? 'rk-atelier__seg-btn--active' : ''
                    }`}
                    aria-pressed={isSelected}
                    onClick={() =>
                      setDesign((prev) => ({ ...prev, sleeveStyle: sleeve.id }))
                    }
                  >
                    {sleeve.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Independent Tri-Colour System */}
          <div className="rk-atelier__section">
            <div className="rk-atelier__section-head">
              <span className="rk-atelier__step">03</span>
              <span className="rk-atelier__label">TRI-COLOUR PALETTE</span>
            </div>

            <div className="rk-atelier__palette-rows">
              <div className="rk-atelier__palette-row">
                <div className="rk-atelier__palette-meta">
                  <span>Primary</span>
                  <strong>{primaryColor.name}</strong>
                </div>
                <div className="rk-atelier__swatches" role="group" aria-label="Primary colour">
                  {JERSEY_PRIMARY_COLORS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      className={`rk-atelier__swatch ${
                        design.primaryId === col.id ? 'rk-atelier__swatch--active' : ''
                      }`}
                      style={{ backgroundColor: col.hex }}
                      aria-label={`Primary colour ${col.name}`}
                      aria-pressed={design.primaryId === col.id}
                      title={col.name}
                      onClick={() =>
                        setDesign((prev) => ({ ...prev, primaryId: col.id }))
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="rk-atelier__palette-row">
                <div className="rk-atelier__palette-meta">
                  <span>Secondary</span>
                  <strong>{secondaryColor.name}</strong>
                </div>
                <div className="rk-atelier__swatches" role="group" aria-label="Secondary colour">
                  {JERSEY_SECONDARY_COLORS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      className={`rk-atelier__swatch ${
                        design.secondaryId === col.id ? 'rk-atelier__swatch--active' : ''
                      }`}
                      style={{ backgroundColor: col.hex }}
                      aria-label={`Secondary colour ${col.name}`}
                      aria-pressed={design.secondaryId === col.id}
                      title={col.name}
                      onClick={() =>
                        setDesign((prev) => ({ ...prev, secondaryId: col.id }))
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="rk-atelier__palette-row">
                <div className="rk-atelier__palette-meta">
                  <span>Accent &amp; Collar</span>
                  <strong>{accentColor.name}</strong>
                </div>
                <div className="rk-atelier__swatches" role="group" aria-label="Accent colour">
                  {JERSEY_ACCENT_COLORS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      className={`rk-atelier__swatch ${
                        design.accentId === col.id ? 'rk-atelier__swatch--active' : ''
                      }`}
                      style={{ backgroundColor: col.hex }}
                      aria-label={`Accent colour ${col.name}`}
                      aria-pressed={design.accentId === col.id}
                      title={col.name}
                      onClick={() =>
                        setDesign((prev) => ({ ...prev, accentId: col.id }))
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Personalisation & Size */}
          <div className="rk-atelier__section">
            <div className="rk-atelier__section-head">
              <span className="rk-atelier__step">04</span>
              <span className="rk-atelier__label">PERSONALISATION &amp; SIZE</span>
            </div>

            <div className="rk-designer__inputs-row">
              <div className="rk-field">
                <label htmlFor="rk-jersey-team" className="rk-designer__label">
                  Team Name
                </label>
                <input
                  id="rk-jersey-team"
                  type="text"
                  maxLength={18}
                  className="rk-designer__input"
                  placeholder="e.g. RALLYKIT FC"
                  value={design.teamName}
                  onChange={(e) => {
                    setDesign((prev) => ({ ...prev, teamName: e.target.value }));
                    if (viewMode === 'back') setViewMode('front');
                  }}
                />
              </div>

              <div className="rk-field">
                <label htmlFor="rk-jersey-player" className="rk-designer__label">
                  Player Name
                </label>
                <input
                  id="rk-jersey-player"
                  type="text"
                  maxLength={14}
                  className="rk-designer__input"
                  placeholder="e.g. MERCER"
                  value={design.playerName}
                  onChange={(e) => {
                    setDesign((prev) => ({ ...prev, playerName: e.target.value }));
                    if (viewMode === 'front') setViewMode('back');
                  }}
                />
              </div>

              <div className="rk-field">
                <label htmlFor="rk-jersey-number" className="rk-designer__label">
                  Number
                </label>
                <input
                  id="rk-jersey-number"
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  className="rk-designer__input"
                  placeholder="10"
                  value={design.jerseyNumber}
                  onChange={handleNumberChange}
                />
              </div>
            </div>

            <div className="rk-atelier__size-grid" role="group" aria-label="Jersey size">
              {JERSEY_SIZES.map((size) => {
                const isSelected = design.size === size;
                return (
                  <button
                    key={size}
                    type="button"
                    className={`rk-designer__size ${
                      isSelected ? 'rk-designer__size--active' : ''
                    }`}
                    aria-pressed={isSelected}
                    onClick={() => setDesign((prev) => ({ ...prev, size }))}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing + Actions */}
          <div className="rk-designer__price-box">
            <div className="rk-designer__price-row">
              <span>Base Matchday Jersey</span>
              <span>{formatPrice(CUSTOM_JERSEY_BASE_PRICE)}</span>
            </div>
            <div className="rk-designer__price-row">
              <span>Custom Name &amp; Number Print</span>
              <span>
                {hasPersonalisation ? formatPrice(CUSTOM_PERSONALISATION_FEE) : '₹0'}
              </span>
            </div>
            <div className="rk-designer__price-row">
              <span>Flat Order Shipping</span>
              <span>{formatPrice(SHIPPING_FEE)}</span>
            </div>
            <div className="rk-designer__price-total">
              <span>Custom Jersey Unit Price</span>
              <strong>{formatPrice(unitPrice)}</strong>
            </div>
          </div>

          <div className="rk-designer__actions">
            <button
              type="button"
              className="rk-btn rk-btn--lime"
              onClick={handleAddCustomJersey}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Add Custom Jersey to Bag ({formatPrice(unitPrice)})</span>
            </button>

            <button
              type="button"
              className="rk-btn rk-btn--outline-light"
              onClick={handleAskCustom}
            >
              <span>Ask About Custom Teamwear</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
