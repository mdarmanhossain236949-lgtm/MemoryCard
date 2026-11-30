import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Eye, Heart, X } from 'lucide-react';
import { GalleryCardVisual } from '../components/GalleryCardVisual';
import { SponsorDownloadModal } from '../components/SponsorDownloadModal';
import { gallery } from '../data/gallery';
import { GalleryItem } from '../types';
import { exportCardAsImage } from '../utils/exportCard';

interface GalleryPageProps {
  initialItem?: GalleryItem | null;
  isGalleryFavorite: (id: string) => boolean;
  onToggleGalleryFavorite: (id: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  initialItem = null,
  isGalleryFavorite,
  onToggleGalleryFavorite,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(initialItem);
  const [downloadTarget, setDownloadTarget] = useState<GalleryItem | null>(null);
  const exportTargetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialItem) {
      setLightboxItem(initialItem);
    }
  }, [initialItem]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.map((g) => g.category)));
    return ['All', ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleConfirmGalleryDownload = async () => {
    if (!exportTargetRef.current || !downloadTarget) return;
    await exportCardAsImage({
      element: exportTargetRef.current,
      filename: `our-memorycard-${downloadTarget.id}`,
      format: 'png',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-[#C9A55C]/15 pb-8">
        <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8] sm:text-4xl">
          🖼️ Vintage Quote Gallery
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B8A995]">
          সংরক্ষিত ও প্রি-ডিজাইনড ভিন্টেজ উক্তি আর্টওয়ার্ক—পছন্দের কার্ডটি বড় আকারে দেখুন অথবা সরাসরি HD কোয়ালিটিতে ডাউনলোড করুন।
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                  : 'border border-[#C9A55C]/20 bg-[#140F0C] text-[#C8B8A2] hover:border-[#C9A55C]/50'
              }`}
            >
              {cat === 'All' ? 'সবগুলো' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Static Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map((item) => {
          const fav = isGalleryFavorite(item.id);
          return (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] transition-colors hover:border-[#C9A55C]/50"
            >
              <div className="relative p-3 pb-0">
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#C9A55C]"
                >
                  <GalleryCardVisual item={item} />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleGalleryFavorite(item.id)}
                  aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
                  className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A55C]/30 bg-[#0E0A08]/80 backdrop-blur-sm transition-colors hover:border-[#C9A55C]"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      fav ? 'fill-[#B33946] text-[#B33946]' : 'text-[#E3C27A]'
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="text-xs text-[#C9A55C]">{item.category}</div>
                  <h2 className="mt-1 font-editorial text-base font-semibold text-[#F3E9D8]">
                    {item.title}
                  </h2>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#C9A55C]/12 pt-3">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-3 py-2 text-xs font-medium text-[#F3E9D8] transition-colors hover:border-[#C9A55C]/55"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#E3C27A]" />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDownloadTarget(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#C9A55C]/35 bg-[#7A1F2B] px-3 py-2 text-xs font-medium text-[#F3E9D8] transition-colors hover:bg-[#932736]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#E3C27A]" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Museum Lightbox Viewer */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#C9A55C]/35 bg-[#140F0C] p-4 shadow-2xl sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#C9A55C]">{lightboxItem.category}</div>
                <h3 className="font-editorial text-lg font-semibold text-[#F3E9D8]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] text-[#F3E9D8] hover:border-[#C9A55C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <GalleryCardVisual item={lightboxItem} large />

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onToggleGalleryFavorite(lightboxItem.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-4 py-2.5 text-xs font-medium text-[#F3E9D8] hover:border-[#C9A55C]"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isGalleryFavorite(lightboxItem.id)
                      ? 'fill-[#B33946] text-[#B33946]'
                      : 'text-[#E3C27A]'
                  }`}
                />
                <span>{isGalleryFavorite(lightboxItem.id) ? 'Saved' : 'Favorite'}</span>
              </button>

              <button
                type="button"
                onClick={() => setDownloadTarget(lightboxItem)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#C9A55C]/45 bg-[#7A1F2B] px-4 py-2.5 text-xs font-medium text-[#F3E9D8] hover:bg-[#932736]"
              >
                <Download className="h-4 w-4 text-[#E3C27A]" />
                <span>HD ডাউনলোড করুন</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Off-screen High-Resolution Export Node for Gallery Card */}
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
          <GalleryCardVisual ref={exportTargetRef} item={downloadTarget} large />
        </div>
      )}

      {/* Sponsor Download Gate Modal */}
      <SponsorDownloadModal
        isOpen={Boolean(downloadTarget)}
        onClose={() => setDownloadTarget(null)}
        onConfirmDownload={handleConfirmGalleryDownload}
        cardTitle={downloadTarget ? `${downloadTarget.title} · Vintage Gallery` : undefined}
      />
    </div>
  );
};
