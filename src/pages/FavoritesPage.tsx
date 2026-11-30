import React, { useMemo, useRef, useState } from 'react';
import { Download, Heart, Sparkles } from 'lucide-react';
import { GalleryCardVisual } from '../components/GalleryCardVisual';
import { PostcardCardItem } from '../components/PostcardCardItem';
import { SponsorDownloadModal } from '../components/SponsorDownloadModal';
import { gallery } from '../data/gallery';
import { postcards } from '../data/postcards';
import { quotes } from '../data/quotes';
import { AppPage, FavoritesState, GalleryItem, PostcardTemplate, RomanticQuote } from '../types';
import { exportCardAsImage } from '../utils/exportCard';

interface FavoritesPageProps {
  favorites: FavoritesState;
  onTogglePostcardFavorite: (id: string) => void;
  onToggleQuoteFavorite: (id: string) => void;
  onToggleGalleryFavorite: (id: string) => void;
  onUseTemplate: (template: PostcardTemplate) => void;
  onUseQuote: (quote: RomanticQuote) => void;
  onNavigate: (page: AppPage) => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favorites,
  onTogglePostcardFavorite,
  onToggleQuoteFavorite,
  onToggleGalleryFavorite,
  onUseTemplate,
  onUseQuote,
  onNavigate,
}) => {
  const [tab, setTab] = useState<'all' | 'postcards' | 'quotes' | 'gallery'>('all');
  const [downloadTarget, setDownloadTarget] = useState<GalleryItem | null>(null);
  const exportRef = useRef<HTMLDivElement>(null);

  const favPostcards = useMemo(
    () => postcards.filter((p) => favorites.postcards.includes(p.id)),
    [favorites.postcards]
  );

  const favQuotes = useMemo(
    () => quotes.filter((q) => favorites.quotes.includes(q.id)),
    [favorites.quotes]
  );

  const favGallery = useMemo(
    () => gallery.filter((g) => favorites.gallery.includes(g.id)),
    [favorites.gallery]
  );

  const totalCount = favPostcards.length + favQuotes.length + favGallery.length;

  const handleDownloadGallery = async () => {
    if (!exportRef.current || !downloadTarget) return;
    await exportCardAsImage({
      element: exportRef.current,
      filename: `our-memorycard-${downloadTarget.id}`,
      format: 'png',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-[#C9A55C]/15 pb-8">
        <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8] sm:text-4xl">
          ♡ আমার পছন্দ
        </h1>
        <p className="mt-2 text-sm text-[#B8A995]">
          আপনার সংরক্ষিত পছন্দের পোস্টকার্ড, রোমান্টিক উক্তি এবং ভিন্টেজ গ্যালারি কার্ডসমূহ (কোনো লগইন ছাড়াই আপনার ব্রাউজারে সংরক্ষিত)।
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { key: 'all', label: `সবগুলো (${totalCount})` },
            { key: 'postcards', label: `পোস্টকার্ড (${favPostcards.length})` },
            { key: 'quotes', label: `উক্তি (${favQuotes.length})` },
            { key: 'gallery', label: `Vintage Gallery (${favGallery.length})` },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as typeof tab)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                tab === item.key
                  ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                  : 'border border-[#C9A55C]/20 bg-[#140F0C] text-[#C8B8A2] hover:border-[#C9A55C]/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {totalCount === 0 ? (
        <div className="mt-12 rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-12 text-center">
          <Heart className="mx-auto h-9 w-9 text-[#C9A55C]/60" />
          <h2 className="mt-4 font-editorial text-xl font-semibold text-[#F3E9D8]">
            এখনো কোনো পছন্দের কার্ড বা উক্তি সংরক্ষণ করা হয়নি
          </h2>
          <p className="mt-2 text-sm text-[#9A8A76]">
            যেকোনো পোস্টকার্ড, উক্তি বা গ্যালারির ছবির ♡ আইকনে ক্লিক করলে এখানে জমা থাকবে।
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('postcards')}
              className="rounded-lg border border-[#C9A55C]/35 bg-[#7A1F2B] px-5 py-2.5 text-xs font-medium text-[#F3E9D8] hover:bg-[#932736]"
            >
              পোস্টকার্ড দেখুন
            </button>
            <button
              type="button"
              onClick={() => onNavigate('generator')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-5 py-2.5 text-xs font-medium text-[#E3C27A] hover:border-[#C9A55C]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>কার্ড তৈরি করুন</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {(tab === 'all' || tab === 'postcards') && favPostcards.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#E3C27A]">
                পছন্দের পোস্টকার্ড ({favPostcards.length})
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {favPostcards.map((template) => (
                  <PostcardCardItem
                    key={template.id}
                    template={template}
                    isFavorite
                    onToggleFavorite={onTogglePostcardFavorite}
                    onUseTemplate={onUseTemplate}
                  />
                ))}
              </div>
            </section>
          )}

          {(tab === 'all' || tab === 'quotes') && favQuotes.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#E3C27A]">
                পছন্দের উক্তি ({favQuotes.length})
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {favQuotes.map((quote) => (
                  <article
                    key={quote.id}
                    className="flex flex-col justify-between rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#C9A55C]">{quote.category}</span>
                        <button
                          type="button"
                          onClick={() => onToggleQuoteFavorite(quote.id)}
                          aria-label="Remove favorite quote"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A55C]/20 bg-[#1A130F]"
                        >
                          <Heart className="h-4 w-4 fill-[#B33946] text-[#B33946]" />
                        </button>
                      </div>
                      <blockquote className="mt-4 font-editorial text-lg leading-relaxed text-[#F3E9D8]">
                        “{quote.text}”
                      </blockquote>
                    </div>
                    <div className="mt-5 border-t border-[#C9A55C]/12 pt-3 text-right">
                      <button
                        type="button"
                        onClick={() => onUseQuote(quote)}
                        className="rounded-lg border border-[#C9A55C]/35 bg-[#7A1F2B] px-3.5 py-1.5 text-xs font-medium text-[#F3E9D8] hover:bg-[#932736]"
                      >
                        ব্যবহার করুন
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(tab === 'all' || tab === 'gallery') && favGallery.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#E3C27A]">
                পছন্দের Vintage Gallery ({favGallery.length})
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {favGallery.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#C9A55C]/20 bg-[#140F0C]"
                  >
                    <div className="relative p-3 pb-0">
                      <GalleryCardVisual item={item} />
                      <button
                        type="button"
                        onClick={() => onToggleGalleryFavorite(item.id)}
                        aria-label="Remove gallery favorite"
                        className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A55C]/30 bg-[#0E0A08]/80"
                      >
                        <Heart className="h-4 w-4 fill-[#B33946] text-[#B33946]" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4">
                      <span className="text-sm font-medium text-[#F3E9D8]">{item.title}</span>
                      <button
                        type="button"
                        onClick={() => setDownloadTarget(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#7A1F2B] px-3 py-1.5 text-xs font-medium text-[#F3E9D8] hover:bg-[#932736]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {downloadTarget && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: '-9999px',
            top: 0,
            width: '540px',
            pointerEvents: 'none',
          }}
        >
          <GalleryCardVisual ref={exportRef} item={downloadTarget} large />
        </div>
      )}

      <SponsorDownloadModal
        isOpen={Boolean(downloadTarget)}
        onClose={() => setDownloadTarget(null)}
        onConfirmDownload={handleDownloadGallery}
        cardTitle={downloadTarget?.title}
      />
    </div>
  );
};
