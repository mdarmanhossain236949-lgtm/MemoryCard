import React from 'react';
import { VintageEffectKey } from '../types';

export function getVintageFilterCss(effect: VintageEffectKey): string {
  switch (effect) {
    case 'sepia':
      return 'sepia(0.72) contrast(1.06) brightness(0.92)';
    case 'old-paper':
      return 'sepia(0.45) contrast(0.95) brightness(0.96) saturate(0.8)';
    case 'faded':
      return 'contrast(0.84) brightness(1.04) saturate(0.68)';
    case 'black-white':
      return 'grayscale(1) contrast(1.14) brightness(0.95)';
    case 'film-grain':
      return 'contrast(1.08) saturate(0.88) brightness(0.95)';
    case 'dust':
      return 'sepia(0.22) contrast(1.02) brightness(0.94)';
    case 'scratch':
      return 'contrast(1.1) sepia(0.28) brightness(0.93)';
    case 'coffee-stain':
      return 'sepia(0.38) saturate(0.9) brightness(0.94)';
    case 'warm-vintage':
      return 'sepia(0.32) saturate(1.16) contrast(1.05) brightness(0.96)';
    case 'original':
    default:
      return 'none';
  }
}

interface VintageEffectOverlayProps {
  effect: VintageEffectKey;
}

export const VintageEffectOverlay: React.FC<VintageEffectOverlayProps> = ({ effect }) => {
  return (
    <>
      {/* Base warm archival vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(0,0,0,0) 45%, rgba(10,6,4,0.62) 100%)',
        }}
      />

      {effect === 'old-paper' && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(226,198,148,0.22) 0%, rgba(154,118,74,0.14) 50%, rgba(78,52,29,0.28) 100%)',
            mixBlendMode: 'multiply',
          }}
        />
      )}

      {effect === 'faded' && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: 'rgba(243, 233, 216, 0.12)',
          }}
        />
      )}

      {effect === 'warm-vintage' && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(227,168,87,0.22) 0%, rgba(122,31,43,0.14) 70%)',
          }}
        />
      )}

      {(effect === 'film-grain' || effect === 'old-paper' || effect === 'sepia') && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id={`grain-${effect}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain-${effect})`} opacity="0.45" />
        </svg>
      )}

      {effect === 'dust' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
        >
          <circle cx="48" cy="64" r="1.1" fill="#F3E9D8" opacity="0.55" />
          <circle cx="130" cy="42" r="0.8" fill="#E3C27A" opacity="0.5" />
          <circle cx="290" cy="88" r="1.4" fill="#F3E9D8" opacity="0.4" />
          <circle cx="345" cy="190" r="0.9" fill="#F3E9D8" opacity="0.6" />
          <circle cx="88" cy="235" r="1.2" fill="#E3C27A" opacity="0.45" />
          <circle cx="215" cy="260" r="0.8" fill="#F3E9D8" opacity="0.5" />
          <circle cx="176" cy="145" r="0.7" fill="#FFF7E8" opacity="0.4" />
          <circle cx="320" cy="40" r="1" fill="#F3E9D8" opacity="0.45" />
          <circle cx="62" cy="175" r="0.7" fill="#F3E9D8" opacity="0.5" />
        </svg>
      )}

      {effect === 'scratch' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
        >
          <line x1="65" y1="0" x2="67" y2="300" stroke="#F3E9D8" strokeWidth="0.6" opacity="0.35" />
          <line x1="288" y1="20" x2="285" y2="275" stroke="#E3C27A" strokeWidth="0.5" opacity="0.3" />
          <path
            d="M110 45 Q 114 90 109 132"
            stroke="#F3E9D8"
            strokeWidth="0.7"
            fill="none"
            opacity="0.35"
          />
          <path
            d="M328 160 Q 332 210 326 260"
            stroke="#F3E9D8"
            strokeWidth="0.6"
            fill="none"
            opacity="0.3"
          />
        </svg>
      )}

      {effect === 'coffee-stain' && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
        >
          <circle
            cx="332"
            cy="242"
            r="44"
            fill="none"
            stroke="#78421B"
            strokeWidth="3.5"
            opacity="0.55"
          />
          <circle
            cx="335"
            cy="245"
            r="41"
            fill="none"
            stroke="#592E10"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <circle cx="72" cy="62" r="18" fill="#6E3B16" opacity="0.16" />
        </svg>
      )}
    </>
  );
};
