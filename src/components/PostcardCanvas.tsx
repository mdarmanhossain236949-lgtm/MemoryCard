import React, { forwardRef } from 'react';
import { EXPORT_RATIOS, FONT_STYLES } from '../data/categories';
import {
  BorderStyleOption,
  CustomTypographySettings,
  ExportRatioKey,
  PostcardTemplate,
  VintageEffectKey,
} from '../types';
import { PostcardArtwork } from './PostcardArtwork';
import { getVintageFilterCss, VintageEffectOverlay } from './VintageEffectOverlay';

export interface PostcardCanvasProps {
  template: PostcardTemplate;
  quoteText: string;
  recipient?: string;
  sender?: string;
  dateText?: string;
  typography: CustomTypographySettings;
  effect: VintageEffectKey;
  borderStyle?: BorderStyleOption;
  exportRatio?: ExportRatioKey;
  compact?: boolean;
  showStamp?: boolean;
  className?: string;
}

export const PostcardCanvas = forwardRef<HTMLDivElement, PostcardCanvasProps>(
  (
    {
      template,
      quoteText,
      recipient = '',
      sender = '',
      dateText = '',
      typography,
      effect,
      borderStyle,
      exportRatio = 'postcard',
      compact = false,
      showStamp = true,
      className = '',
    },
    ref
  ) => {
    const activeBorder = borderStyle ?? template.style.borderStyle;
    const ratioObj = EXPORT_RATIOS.find((r) => r.key === exportRatio) ?? EXPORT_RATIOS[0];
    const fontObj =
      FONT_STYLES.find((f) => f.key === typography.fontFamily) ?? FONT_STYLES[0];
    const filterCss = getVintageFilterCss(effect);

    const positionJustify =
      typography.textPosition === 'top'
        ? 'flex-start'
        : typography.textPosition === 'bottom'
          ? 'flex-end'
          : 'center';

    const scaledFontSize = compact
      ? Math.max(13, Math.round(typography.fontSize * 0.62))
      : exportRatio === 'instagram-story' || exportRatio === 'whatsapp-status'
        ? Math.round(typography.fontSize * 0.96)
        : typography.fontSize;

    // Subtle dark scrim to preserve >=4.5:1 legibility across all photos and archival scenes
    const isLightText =
      typography.textColor !== '#231A14' && typography.textColor !== '#7A1F2B';

    return (
      <div
        ref={ref}
        className={`relative overflow-hidden select-none ${className}`}
        style={{
          aspectRatio: ratioObj.aspectCss,
          backgroundColor: '#0E0A07',
          borderRadius: compact ? '10px' : '12px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Background Artwork Layer */}
        <PostcardArtwork
          image={template.image}
          alt={`${template.title} - ${template.titleBn}`}
          scene={template.scene}
          palette={template.palette}
          filterCss={filterCss}
        />

        {/* Contrast Legibility Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isLightText
              ? 'linear-gradient(180deg, rgba(10,7,5,0.52) 0%, rgba(10,7,5,0.44) 48%, rgba(10,7,5,0.72) 100%)'
              : 'linear-gradient(180deg, rgba(243,233,216,0.78) 0%, rgba(243,233,216,0.7) 50%, rgba(243,233,216,0.82) 100%)',
          }}
        />

        {/* Vintage Effects Overlay */}
        <VintageEffectOverlay effect={effect} />

        {/* Decorative Frame Borders */}
        <BorderFrame borderStyle={activeBorder} compact={compact} />

        {/* Decorative Vintage Postage Stamp & Postmark */}
        {showStamp && !compact && (
          <div
            className="pointer-events-none absolute right-5 top-5 z-10 flex items-start gap-2"
            style={{ opacity: 0.85 }}
          >
            {/* Wavy postmark lines */}
            <svg width="46" height="32" viewBox="0 0 46 32" className="mt-2">
              <path
                d="M2 8 Q12 4 22 8 T42 8 M2 16 Q12 12 22 16 T42 16 M2 24 Q12 20 22 24 T42 24"
                fill="none"
                stroke="#E3C27A"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
            </svg>
            <div
              className="flex flex-col items-center justify-center px-2 py-1.5"
              style={{
                border: '1px dashed rgba(227, 194, 122, 0.55)',
                backgroundColor: 'rgba(18, 13, 10, 0.65)',
                color: '#E3C27A',
                minWidth: '54px',
              }}
            >
              <span
                style={{
                  fontSize: '7px',
                  letterSpacing: '0.16em',
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                ARCHIVE
              </span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                1974
              </span>
              <span
                style={{
                  fontSize: '6px',
                  letterSpacing: '0.12em',
                  opacity: 0.8,
                }}
              >
                POSTAGE
              </span>
            </div>
          </div>
        )}

        {/* Content Typography Container */}
        <div
          className="relative z-10 flex h-full w-full flex-col"
          style={{
            padding: compact ? '20px' : 'clamp(24px, 5vw, 44px)',
            justifyContent: positionJustify,
            fontFamily: fontObj.fontFamilyCss,
            color: typography.textColor,
          }}
        >
          {/* Optional Top-Left Recipient */}
          {recipient.trim() !== '' && (
            <div
              style={{
                textAlign: typography.textAlign,
                fontSize: compact ? '11px' : '15px',
                fontWeight: 500,
                letterSpacing: '0.03em',
                color: isLightText ? '#E3C27A' : '#7A1F2B',
                marginBottom: compact ? '8px' : '14px',
                textShadow: isLightText ? '0 1px 6px rgba(0,0,0,0.65)' : 'none',
              }}
            >
              {recipient}
            </div>
          )}

          {/* Main Quote Body */}
          <div
            style={{
              textAlign: typography.textAlign,
              fontSize: `${scaledFontSize}px`,
              fontWeight: typography.isBold ? 700 : 400,
              fontStyle: typography.isItalic ? 'italic' : 'normal',
              letterSpacing: `${typography.letterSpacing}em`,
              lineHeight: typography.lineHeight,
              textShadow: isLightText ? '0 2px 14px rgba(0, 0, 0, 0.78)' : 'none',
              wordBreak: 'break-word',
            }}
          >
            “{quoteText || template.defaultQuote}”
          </div>

          {/* Sender & Optional Date Footer inside Postcard */}
          {(sender.trim() !== '' || dateText.trim() !== '') && (
            <div
              className="flex flex-wrap items-end justify-between gap-2"
              style={{
                marginTop: compact ? '10px' : '22px',
                paddingTop: compact ? '6px' : '12px',
                borderTop: isLightText
                  ? '1px solid rgba(227, 194, 122, 0.25)'
                  : '1px solid rgba(35, 26, 20, 0.2)',
              }}
            >
              <span
                style={{
                  fontSize: compact ? '10px' : '13px',
                  opacity: 0.82,
                  color: isLightText ? '#D8C3A5' : '#4A392E',
                  fontFamily: "'Cormorant Garamond', 'Noto Serif Bengali', serif",
                }}
              >
                {dateText}
              </span>
              {sender.trim() !== '' && (
                <span
                  style={{
                    fontSize: compact ? '11px' : '15px',
                    fontStyle: 'italic',
                    color: isLightText ? '#E3C27A' : '#7A1F2B',
                    textShadow: isLightText ? '0 1px 6px rgba(0,0,0,0.65)' : 'none',
                  }}
                >
                  — {sender}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Subtle bottom-left wax seal emblem on full preview */}
        {!compact && (
          <div
            className="pointer-events-none absolute bottom-5 left-5 z-10 flex items-center gap-2"
            style={{ opacity: 0.78 }}
          >
            <svg width="26" height="26" viewBox="0 0 28 28">
              <circle
                cx="14"
                cy="14"
                r="12"
                fill="#7A1F2B"
                fillOpacity="0.88"
                stroke="#E3C27A"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <circle
                cx="14"
                cy="14"
                r="8"
                fill="none"
                stroke="#E3C27A"
                strokeWidth="0.7"
                strokeOpacity="0.6"
              />
              <path
                d="M14 18.2 C14 18.2 9.5 15.1 9.5 12.3 C9.5 10.8 10.7 9.8 12 9.8 C12.9 9.8 13.6 10.3 14 11 C14.4 10.3 15.1 9.8 16 9.8 C17.3 9.8 18.5 10.8 18.5 12.3 C18.5 15.1 14 18.2 14 18.2 Z"
                fill="#F3E9D8"
                fillOpacity="0.9"
              />
            </svg>
            <span
              style={{
                fontSize: '10px',
                letterSpacing: '0.14em',
                color: isLightText ? 'rgba(243, 233, 216, 0.58)' : 'rgba(35, 26, 20, 0.6)',
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              OUR MEMORYCARD
            </span>
          </div>
        )}
      </div>
    );
  }
);

PostcardCanvas.displayName = 'PostcardCanvas';

const BorderFrame: React.FC<{ borderStyle: BorderStyleOption; compact?: boolean }> = ({
  borderStyle,
  compact,
}) => {
  const inset = compact ? '8px' : '14px';
  const innerInset = compact ? '12px' : '20px';

  if (borderStyle === 'ornate-gold') {
    return (
      <>
        <div
          className="pointer-events-none absolute"
          style={{
            inset,
            border: '1px solid rgba(227, 194, 122, 0.58)',
            borderRadius: '4px',
          }}
        />
        <div
          className="pointer-events-none absolute"
          style={{
            inset: innerInset,
            border: '1px solid rgba(227, 194, 122, 0.25)',
            borderRadius: '2px',
          }}
        />
      </>
    );
  }

  if (borderStyle === 'letter-frame') {
    return (
      <div
        className="pointer-events-none absolute"
        style={{
          inset,
          border: '1px dashed rgba(243, 233, 216, 0.45)',
          borderRadius: '4px',
        }}
      />
    );
  }

  if (borderStyle === 'film-strip') {
    return (
      <div
        className="pointer-events-none absolute"
        style={{
          inset,
          borderTop: '2px solid rgba(243, 233, 216, 0.45)',
          borderBottom: '2px solid rgba(243, 233, 216, 0.45)',
          borderLeft: '1px solid rgba(227, 194, 122, 0.2)',
          borderRight: '1px solid rgba(227, 194, 122, 0.2)',
        }}
      />
    );
  }

  if (borderStyle === 'minimal-cream') {
    return (
      <div
        className="pointer-events-none absolute"
        style={{
          inset,
          border: '1px solid rgba(243, 233, 216, 0.28)',
        }}
      />
    );
  }

  // 'classic'
  return (
    <div
      className="pointer-events-none absolute"
      style={{
        inset,
        border: '1px solid rgba(201, 165, 92, 0.4)',
        borderRadius: '6px',
      }}
    />
  );
};
