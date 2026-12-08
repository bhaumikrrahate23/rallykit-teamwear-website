import { useId } from 'react';

function isLightHex(hex) {
  const clean = (hex || '#151515').replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 165;
}

export default function JerseyPreview({
  patternId = 'apex-chevron',
  sleeveStyle = 'raglan',
  primaryColor = '#151515',
  secondaryColor = '#D7FF38',
  accentColor = '#D7FF38',
  colorCombo,
  styleId,
  teamName,
  playerName,
  jerseyNumber,
  side = 'front',
  compact = false,
}) {
  const uid = useId().replace(/:/g, '');
  const fullClip = `rk-full-clip-${uid}`;
  const torsoClip = `rk-torso-clip-${uid}`;
  const meshPattern = `rk-mesh-${uid}`;
  const depthGrad = `rk-depth-${uid}`;
  const horizonGrad = `rk-horizon-${uid}`;

  // Support legacy cart items if colorCombo/styleId are passed
  const resolvedPattern = patternId || styleId || 'apex-chevron';
  const primary = colorCombo?.primary || primaryColor;
  const secondary = colorCombo?.secondary || secondaryColor;
  const accent = colorCombo?.accent || accentColor || secondary;
  const isSleeveless = sleeveStyle === 'sleeveless';

  const lightBody = isLightHex(primary);
  const lightSecondary = isLightHex(secondary);

  const inkOnPrimary = lightBody ? '#141414' : '#F5F4F0';
  const inkOnSecondary = lightSecondary ? '#141414' : '#F5F4F0';

  const displayTeam = (teamName || '').trim().toUpperCase();
  const displayPlayer = (playerName || '').trim().toUpperCase();
  const displayNum = (jerseyNumber || '').trim();

  const teamFontSize =
    displayTeam.length > 14 ? 12 : displayTeam.length > 10 ? 14.5 : 17;
  const playerFontSize =
    displayPlayer.length > 12 ? 12.5 : displayPlayer.length > 8 ? 15 : 17;

  // Determine outer silhouette path by sleeve cut
  const outerPath = isSleeveless
    ? 'M128 42 Q180 62 232 42 L262 56 Q254 110 268 148 L268 342 Q180 350 92 342 L92 148 Q106 110 98 56 Z'
    : 'M126 42 Q180 62 234 42 L334 94 L308 164 L268 142 L268 342 Q180 350 92 342 L92 142 L52 164 L26 94 Z';

  const torsoPath =
    'M126 42 Q180 62 234 42 L268 56 L268 342 Q180 350 92 342 L92 56 Z';

  const chestTextColor =
    resolvedPattern === 'contour-horizon' && !isLightHex(secondary)
      ? '#F5F4F0'
      : resolvedPattern === 'apex-chevron' || resolvedPattern === 'minimal-pro'
        ? inkOnPrimary
        : inkOnPrimary;

  return (
    <svg
      viewBox="0 0 360 390"
      className={compact ? 'rk-jersey-svg rk-jersey-svg--compact' : 'rk-jersey-svg'}
      role="img"
      aria-label={`RALLYKIT custom jersey ${side} preview`}
    >
      <defs>
        <clipPath id={fullClip}>
          <path d={outerPath} />
        </clipPath>
        <clipPath id={torsoClip}>
          <path d={torsoPath} />
        </clipPath>
        <pattern
          id={meshPattern}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="2"
            cy="2"
            r="0.7"
            fill={lightBody ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)'}
          />
          <circle
            cx="6"
            cy="6"
            r="0.7"
            fill={lightBody ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)'}
          />
        </pattern>
        <linearGradient id={depthGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="50%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id={horizonGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={secondary} stopOpacity="0.95" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {!compact && (
        <ellipse cx="180" cy="366" rx="86" ry="9" fill="rgba(17, 17, 17, 0.22)" />
      )}

      <g clipPath={`url(#${fullClip})`}>
        {/* Base Body Colour */}
        <rect x="0" y="0" width="360" height="390" fill={primary} />

        {/* PATTERN 1: Apex Chevron — angular chest geometry + shoulder wedge */}
        {resolvedPattern === 'apex-chevron' && (
          <g clipPath={`url(#${torsoClip})`}>
            <polygon
              points="90,218 180,264 270,218 270,248 180,294 90,248"
              fill={secondary}
            />
            <polygon
              points="90,256 180,302 270,256 270,270 180,316 90,270"
              fill={accent}
              opacity="0.92"
            />
          </g>
        )}

        {/* PATTERN 2: Velocity Split — asymmetric geometric diagonal & side cut */}
        {resolvedPattern === 'velocity-split' && (
          <g clipPath={`url(#${torsoClip})`}>
            <polygon points="90,40 164,40 90,210" fill={secondary} opacity="0.92" />
            <polygon points="270,190 270,350 184,350" fill={secondary} opacity="0.88" />
            <polygon points="90,224 270,118 270,130 90,236" fill={accent} />
          </g>
        )}

        {/* PATTERN 3: Heritage Stripe — twin architectural vertical stripes */}
        {resolvedPattern === 'heritage-vertical' && (
          <g clipPath={`url(#${torsoClip})`}>
            <rect x="120" y="40" width="16" height="315" fill={secondary} opacity="0.9" />
            <rect x="224" y="40" width="16" height="315" fill={secondary} opacity="0.9" />
            <rect x="140" y="40" width="4" height="315" fill={accent} />
            <rect x="216" y="40" width="4" height="315" fill={accent} />
          </g>
        )}

        {/* PATTERN 4: Contour Band — modern lower-fade gradient athletic band */}
        {resolvedPattern === 'contour-horizon' && (
          <g clipPath={`url(#${torsoClip})`}>
            <rect x="90" y="210" width="180" height="145" fill={`url(#${horizonGrad})`} />
            <rect x="90" y="206" width="180" height="6" fill={accent} />
          </g>
        )}

        {/* PATTERN 5: Minimal Pro — crisp shoulder/side seam piping */}
        {resolvedPattern === 'minimal-pro' && (
          <g clipPath={`url(#${torsoClip})`}>
            <rect x="92" y="138" width="7" height="208" fill={secondary} />
            <rect x="261" y="138" width="7" height="208" fill={secondary} />
            <rect x="92" y="330" width="176" height="5" fill={accent} />
          </g>
        )}

        {/* SLEEVE TREATMENT: Raglan Cut */}
        {sleeveStyle === 'raglan' && (
          <g>
            <polygon points="126,42 26,94 52,164 96,142 136,52" fill={secondary} />
            <polygon points="234,42 334,94 308,164 264,142 224,52" fill={secondary} />
            <line x1="136" y1="52" x2="96" y2="142" stroke={accent} strokeWidth="2.5" />
            <line x1="224" y1="52" x2="264" y2="142" stroke={accent} strokeWidth="2.5" />
          </g>
        )}

        {/* SLEEVE TREATMENT: Set-In Pro */}
        {sleeveStyle === 'set-in' && (
          <g>
            <path
              d="M98 54 Q102 104 94 142 M262 54 Q258 104 266 142"
              fill="none"
              stroke={accent}
              strokeWidth="2"
              opacity="0.85"
            />
            <polygon points="26,94 38,88 62,158 52,164" fill={secondary} />
            <polygon points="334,94 322,88 298,158 308,164" fill={secondary} />
          </g>
        )}

        {/* SLEEVE TREATMENT: Sleeveless Armhole Piping */}
        {sleeveStyle === 'sleeveless' && (
          <g>
            <path
              d="M98 56 Q106 110 92 148"
              fill="none"
              stroke={secondary}
              strokeWidth="7"
            />
            <path
              d="M262 56 Q254 110 268 148"
              fill="none"
              stroke={secondary}
              strokeWidth="7"
            />
            <path
              d="M98 56 Q106 110 92 148 M262 56 Q254 110 268 148"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
          </g>
        )}

        {/* Micro-mesh performance knit overlay & fabric depth */}
        <rect x="0" y="0" width="360" height="390" fill={`url(#${meshPattern})`} />
        <rect x="0" y="0" width="360" height="390" fill={`url(#${depthGrad})`} />

        {/* Hem accent piping */}
        <path
          d="M92 336 Q180 344 268 336"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          opacity="0.85"
        />
      </g>

      {/* Ribbed Collar & V-Notch */}
      <path
        d={
          side === 'front'
            ? 'M126 42 Q180 84 234 42 L226 35 Q180 70 134 35 Z'
            : 'M126 42 Q180 56 234 42 L228 35 Q180 48 132 35 Z'
        }
        fill={accent}
      />
      <path
        d={
          side === 'front'
            ? 'M134 35 Q180 70 226 35 Q180 46 134 35 Z'
            : 'M132 35 Q180 48 228 35 Q180 33 132 35 Z'
        }
        fill="#141414"
      />

      {/* FRONT GRAPHICS */}
      {side === 'front' && (
        <g>
          {/* Woven RALLYKIT Shield Crest on Left Chest */}
          <g transform="translate(216, 102)">
            <path
              d="M0 0 H24 V18 L12 25 L0 18 Z"
              fill="#111111"
              stroke={accent}
              strokeWidth="1.6"
            />
            <polygon points="5,16 10,5 13,5 8,16" fill={accent} />
            <polygon points="12,16 17,5 20,5 15,16" fill={accent} />
          </g>

          {/* Small Front Number on Right Chest */}
          {displayNum && (
            <text
              x="132"
              y="122"
              textAnchor="middle"
              fill={inkOnPrimary}
              fontFamily="Oswald, Impact, sans-serif"
              fontWeight="700"
              fontSize="21"
              letterSpacing="0.5"
            >
              {displayNum}
            </text>
          )}

          {/* Team Name Across Chest */}
          {displayTeam && (
            <g>
              {resolvedPattern === 'velocity-split' && (
                <rect
                  x="114"
                  y="165"
                  width="132"
                  height="28"
                  fill="rgba(17,17,17,0.72)"
                />
              )}
              <text
                x="180"
                y="185"
                textAnchor="middle"
                fill={
                  resolvedPattern === 'velocity-split' ? '#F5F4F0' : chestTextColor
                }
                fontFamily="Oswald, Impact, sans-serif"
                fontWeight="700"
                fontSize={teamFontSize}
                letterSpacing="1.8"
              >
                {displayTeam}
              </text>
            </g>
          )}
        </g>
      )}

      {/* BACK GRAPHICS */}
      {side === 'back' && (
        <g>
          {/* Neckline RALLYKIT tag */}
          <rect x="166" y="54" width="28" height="4" fill={accent} opacity="0.85" />

          {/* Player Name */}
          {displayPlayer && (
            <text
              x="180"
              y="110"
              textAnchor="middle"
              fill={inkOnPrimary}
              fontFamily="Oswald, Impact, sans-serif"
              fontWeight="700"
              fontSize={playerFontSize}
              letterSpacing="2"
            >
              {displayPlayer}
            </text>
          )}

          {/* Bold Back Jersey Number */}
          {displayNum && (
            <text
              x="180"
              y="222"
              textAnchor="middle"
              fill={inkOnPrimary}
              stroke={
                resolvedPattern === 'velocity-split' || resolvedPattern === 'heritage-vertical'
                  ? primary
                  : 'none'
              }
              strokeWidth={
                resolvedPattern === 'velocity-split' || resolvedPattern === 'heritage-vertical'
                  ? 2.5
                  : 0
              }
              paintOrder="stroke"
              fontFamily="Oswald, Impact, sans-serif"
              fontWeight="700"
              fontSize="102"
              letterSpacing="-1"
            >
              {displayNum}
            </text>
          )}
        </g>
      )}

      {/* Crisp Outer Silhouette Edge */}
      <path
        d={outerPath}
        fill="none"
        stroke={lightBody ? 'rgba(17, 17, 17, 0.35)' : 'rgba(255, 255, 255, 0.22)'}
        strokeWidth="1.5"
      />
    </svg>
  );
}
