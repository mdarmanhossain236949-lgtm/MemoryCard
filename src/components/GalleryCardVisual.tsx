import React, { forwardRef } from 'react';
import { GalleryItem } from '../types';
import { PostcardArtwork } from './PostcardArtwork';

interface GalleryCardVisualProps {
  item: GalleryItem;
  className?: string;
  large?: boolean;
}

/**
 * Static pre-designed Vintage Quote Gallery artwork card (non-editable).
 */
export const GalleryCardVisual = forwardRef<HTMLDivElement, GalleryCardVisualProps>(
  ({ item, className = '', large = false }, ref) => {
    return (
      <div
        ref={ref}
        className={`relative overflow-hidden select-none ${className}`}
        style={{
          aspectRatio: '3 / 4',
          backgroundColor: '#0E0A07',
          borderRadius: large ? '12px' : '10px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
        }}
      >
        <PostcardArtwork
          image={item.image}
          alt={`${item.title} - ${item.quoteText}`}
          scene={item.scene}
          palette={item.palette}
          filterCss="sepia(0.24) contrast(1.06) brightness(0.9)"
        />

        {/* Editorial Contrast Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,8,6,0.38) 0%, rgba(11,8,6,0.52) 52%, rgba(11,8,6,0.84) 100%)',
          }}
        />

        {/* Ornate Double Archival Frame */}
        <div
          className="pointer-events-none absolute"
          style={{
            inset: large ? '16px' : '10px',
            border: '1px solid rgba(227, 194, 122, 0.5)',
            borderRadius: '4px',
          }}
        />
        <div
          className="pointer-events-none absolute"
          style={{
            inset: large ? '22px' : '14px',
            border: '1px solid rgba(227, 194, 122, 0.2)',
            borderRadius: '2px',
          }}
        />

        {/* Pre-designed Quote Artwork Typography */}
        <div
          className="relative z-10 flex h-full w-full flex-col items-center justify-between text-center"
          style={{ padding: large ? '38px 34px' : '22px 18px' }}
        >
          <span
            style={{
              fontSize: large ? '11px' : '9px',
              letterSpacing: '0.2em',
              color: '#E3C27A',
              fontFamily: "'Cormorant Garamond', 'Noto Serif Bengali', serif",
            }}
          >
            {item.subText || 'OUR MEMORYCARD ARCHIVE'}
          </span>

          <div
            style={{
              color: '#F3E9D8',
              fontFamily:
                item.language === 'bn'
                  ? "'Noto Serif Bengali', Georgia, serif"
                  : "'Playfair Display', Georgia, serif",
              fontSize: large ? '28px' : '18px',
              lineHeight: 1.5,
              fontStyle: item.language === 'en' ? 'italic' : 'normal',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
            }}
          >
            “{item.quoteText}”
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <span
              style={{
                width: '36px',
                height: '1px',
                backgroundColor: 'rgba(227, 194, 122, 0.55)',
                display: 'block',
              }}
            />
            <span
              style={{
                fontSize: large ? '11px' : '9px',
                letterSpacing: '0.16em',
                color: '#C8B8A2',
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              OUR MEMORYCARD
            </span>
          </div>
        </div>
      </div>
    );
  }
);

GalleryCardVisual.displayName = 'GalleryCardVisual';
