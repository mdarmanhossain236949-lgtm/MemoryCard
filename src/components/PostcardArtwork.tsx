import React, { useState } from 'react';
import { ArtworkSceneKey } from '../types';

interface PostcardArtworkProps {
  image?: string;
  alt: string;
  scene: ArtworkSceneKey;
  palette: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    glow: string;
  };
  filterCss?: string;
}

/**
 * Renders either the pre-generated static photograph (with lazy loading and error fallback)
 * OR a custom atmospheric archival SVG/CSS illustration tailored to the template scene.
 */
export const PostcardArtwork: React.FC<PostcardArtworkProps> = ({
  image,
  alt,
  scene,
  palette,
  filterCss = 'none',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: filterCss }}
      />
    );
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 35%, ${palette.glow}55 0%, ${palette.bgFrom} 45%, ${palette.bgTo} 100%)`,
        filter: filterCss,
      }}
    >
      <ArchivalSceneSvg scene={scene} accent={palette.accent} glow={palette.glow} />
    </div>
  );
};

const ArchivalSceneSvg: React.FC<{
  scene: ArtworkSceneKey;
  accent: string;
  glow: string;
}> = ({ scene, accent, glow }) => {
  switch (scene) {
    case 'monsoon-umbrella':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="rainGlow" cx="50%" cy="35%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#rainGlow)" />
          {/* Rain streaks */}
          <g stroke={accent} strokeOpacity="0.22" strokeWidth="1">
            <line x1="40" y1="10" x2="25" y2="90" />
            <line x1="95" y1="30" x2="80" y2="120" />
            <line x1="160" y1="5" x2="145" y2="95" />
            <line x1="230" y1="20" x2="215" y2="110" />
            <line x1="300" y1="15" x2="285" y2="105" />
            <line x1="360" y1="35" x2="345" y2="125" />
            <line x1="70" y1="150" x2="55" y2="240" />
            <line x1="330" y1="140" x2="315" y2="230" />
          </g>
          {/* Vintage umbrella silhouette */}
          <path
            d="M120 175 C135 110, 265 110, 280 175 Q240 162 200 175 Q160 162 120 175 Z"
            fill="#14100E"
            stroke={accent}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line x1="200" y1="120" x2="200" y2="250" stroke={accent} strokeOpacity="0.6" strokeWidth="2" />
          <path d="M200 250 Q200 264 214 260" fill="none" stroke={accent} strokeOpacity="0.6" strokeWidth="2" />
          {/* Water ripples */}
          <ellipse cx="200" cy="272" rx="95" ry="10" fill="none" stroke={accent} strokeOpacity="0.22" />
          <ellipse cx="200" cy="272" rx="50" ry="5" fill="none" stroke={accent} strokeOpacity="0.3" />
        </svg>
      );

    case 'couple-silhouette':
    case 'proposal-ring':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="130" r="85" fill={glow} fillOpacity="0.28" />
          <circle cx="200" cy="130" r="52" fill={accent} fillOpacity="0.14" />
          {scene === 'proposal-ring' ? (
            <g transform="translate(200,145)">
              <circle cx="0" cy="10" r="28" fill="none" stroke={accent} strokeWidth="3.5" strokeOpacity="0.72" />
              <polygon points="0,-28 10,-16 0,-8 -10,-16" fill={accent} fillOpacity="0.85" />
            </g>
          ) : (
            <g fill="#0A0706" fillOpacity="0.85">
              <circle cx="176" cy="148" r="14" />
              <path d="M158 240 L165 168 Q176 162 188 168 L192 240 Z" />
              <circle cx="218" cy="154" r="13" />
              <path d="M200 240 L206 172 Q218 166 230 172 L236 240 Z" />
            </g>
          )}
          <line x1="60" y1="240" x2="340" y2="240" stroke={accent} strokeOpacity="0.25" />
        </svg>
      );

    case 'quiet-river':
    case 'golden-sunset':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="148" r="46" fill={accent} fillOpacity="0.32" />
          <circle cx="200" cy="148" r="78" fill={glow} fillOpacity="0.18" />
          <path d="M0 185 Q120 176 200 185 T400 185 L400 300 L0 300 Z" fill="#0B0807" fillOpacity="0.72" />
          {/* Traditional Bengali riverboat */}
          <path d="M145 198 Q200 218 262 196 L245 207 Q200 215 156 207 Z" fill="#1C140E" stroke={accent} strokeOpacity="0.55" />
          <path d="M196 196 L196 150 L232 186 Z" fill={accent} fillOpacity="0.22" stroke={accent} strokeOpacity="0.45" />
          <line x1="120" y1="228" x2="280" y2="228" stroke={accent} strokeOpacity="0.25" strokeDasharray="18 10" />
          <line x1="145" y1="246" x2="255" y2="246" stroke={accent} strokeOpacity="0.18" strokeDasharray="12 14" />
        </svg>
      );

    case 'classic-cinema':
    case 'film-reel':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Projector light beam */}
          <polygon points="40,40 380,10 380,290 40,260" fill={accent} fillOpacity="0.06" />
          {/* Film sprocket columns */}
          <g fill="#050505" fillOpacity="0.65">
            <rect x="0" y="0" width="28" height="300" />
            <rect x="372" y="0" width="28" height="300" />
          </g>
          <g fill={accent} fillOpacity="0.25">
            {[20, 60, 100, 140, 180, 220, 260].map((y) => (
              <React.Fragment key={y}>
                <rect x="8" y={y} width="12" height="16" rx="2" />
                <rect x="380" y={y} width="12" height="16" rx="2" />
              </React.Fragment>
            ))}
          </g>
          {/* Vintage film reel circle */}
          <circle cx="200" cy="150" r="68" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="200" cy="150" r="14" fill="none" stroke={accent} strokeOpacity="0.32" strokeWidth="1.5" />
        </svg>
      );

    case 'heritage-newspaper':
    case 'aged-parchment':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect x="28" y="24" width="344" height="252" fill="none" stroke={accent} strokeOpacity="0.24" strokeWidth="1" />
          <line x1="48" y1="54" x2="352" y2="54" stroke={accent} strokeOpacity="0.3" strokeWidth="2" />
          <line x1="48" y1="60" x2="352" y2="60" stroke={accent} strokeOpacity="0.18" strokeWidth="0.8" />
          <g stroke={accent} strokeOpacity="0.12" strokeWidth="1.5">
            <line x1="48" y1="90" x2="180" y2="90" />
            <line x1="48" y1="108" x2="175" y2="108" />
            <line x1="48" y1="126" x2="180" y2="126" />
            <line x1="220" y1="90" x2="352" y2="90" />
            <line x1="220" y1="108" x2="345" y2="108" />
            <line x1="220" y1="126" x2="352" y2="126" />
          </g>
        </svg>
      );

    case 'sealed-envelope':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect x="65" y="65" width="270" height="170" rx="4" fill="#18100C" fillOpacity="0.7" stroke={accent} strokeOpacity="0.32" />
          <polyline points="65,65 200,162 335,65" fill="none" stroke={accent} strokeOpacity="0.32" />
          <circle cx="200" cy="162" r="18" fill="#7A1F2B" fillOpacity="0.85" stroke={accent} strokeOpacity="0.6" />
          <circle cx="200" cy="162" r="12" fill="none" stroke={accent} strokeOpacity="0.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'long-distance-stars':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <path d="M295 55 A32 32 0 1 0 330 98 A26 26 0 1 1 295 55 Z" fill={accent} fillOpacity="0.45" />
          {[
            [60, 50], [115, 38], [180, 72], [235, 44], [95, 112],
            [340, 125], [145, 95], [260, 115], [50, 148],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 1.5 : 1} fill={accent} fillOpacity="0.65" />
          ))}
          <path d="M0 245 Q100 220 200 240 T400 232 L400 300 L0 300 Z" fill="#06070B" fillOpacity="0.85" />
        </svg>
      );

    case 'valentine-candle':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="120" r="88" fill={accent} fillOpacity="0.12" />
          <circle cx="200" cy="120" r="44" fill={glow} fillOpacity="0.24" />
          {/* Candle */}
          <rect x="190" y="155" width="20" height="80" rx="2" fill="#E3D2B8" fillOpacity="0.35" />
          <path d="M200 112 Q212 135 200 150 Q188 135 200 112 Z" fill="#F2B705" fillOpacity="0.72" />
          <ellipse cx="200" cy="240" rx="52" ry="8" fill="none" stroke={accent} strokeOpacity="0.35" />
        </svg>
      );

    case 'vintage-house':
    case 'bengali-courtyard':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Heritage arched veranda silhouette */}
          <path
            d="M40 260 L40 80 L360 80 L360 260"
            fill="none"
            stroke={accent}
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <path
            d="M80 260 L80 140 A60 60 0 0 1 200 140 L200 260 M200 260 L200 140 A60 60 0 0 1 320 140 L320 260"
            fill="none"
            stroke={accent}
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
          <circle cx="140" cy="150" r="40" fill={glow} fillOpacity="0.22" />
        </svg>
      );

    case 'autumn-nature':
    case 'jasmine-flowers':
    default:
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="200" cy="150" r="95" fill={glow} fillOpacity="0.18" />
          <path
            d="M80 260 Q140 180 200 120 Q250 185 320 260"
            fill="none"
            stroke={accent}
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <circle cx="160" cy="135" r="18" fill="none" stroke={accent} strokeOpacity="0.28" />
          <circle cx="235" cy="165" r="14" fill="none" stroke={accent} strokeOpacity="0.24" />
          <circle cx="200" cy="105" r="11" fill="none" stroke={accent} strokeOpacity="0.32" />
        </svg>
      );
  }
};
