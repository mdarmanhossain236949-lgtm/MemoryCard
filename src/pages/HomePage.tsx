import React, { useState } from 'react';
import { ArrowRight, Image as ImageIcon, Sparkles } from 'lucide-react';
import { GlobalSearchBar } from '../components/GlobalSearchBar';
import { PostcardCanvas } from '../components/PostcardCanvas';
import { PostcardCardItem } from '../components/PostcardCardItem';
import { MOOD_CATEGORIES } from '../data/categories';
import { postcards } from '../data/postcards';
import { AppPage, GalleryItem, PostcardTemplate, RomanticQuote } from '../types';

interface HomePageProps {
  onNavigate: (page: AppPage) => void;
  onUseTemplate: (template: PostcardTemplate) => void;
  onUseQuote: (quote: RomanticQuote) => void;
  onSelectCategory: (categoryId: string) => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
  isPostcardFavorite: (id: string) => boolean;
  onTogglePostcardFavorite: (id: string) => void;
}

const COLLECTION_SECTIONS: Array<{
  key: 'popular' | 'new' | 'romantic' | 'rainy' | 'letter';
  title: string;
  subtitle: string;
}> = [
  {
    key: 'popular',
    title: '🔥 জনপ্রিয় Memory Cards',
    subtitle: 'সবচেয়ে বেশি পছন্দ করা ক্লাসিক ভিন্টেজ ডিজাইনসমূহ',
  },
  {
    key: 'new',
    title: '✨ নতুন ডিজাইন',
    subtitle: 'আর্কাইভে সদ্য যুক্ত হওয়া নতুন পোস্টকার্ড',
  },
  {
    key: 'romantic',
    title: '❤️ Romantic Collection',
    subtitle: 'ভালোবাসা ও গভীর অনুভূতির বিশেষ সংগ্রহ',
  },
  {
    key: 'rainy',
    title: '🌧️ Rainy Love Collection',
    subtitle: 'বর্ষার সন্ধ্যা, ছাতা ও ক্যাফের স্মৃতিময় পোস্টকার্ড',
  },
  {
    key: 'letter',
    title: '💌 Vintage Letter Collection',
    subtitle: 'পুরনো প্রেমপত্র, খাম ও গালা সিলমোহরের ঐতিহ্য',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onUseTemplate,
  onUseQuote,
  onSelectCategory,
  onSelectGalleryItem,
  isPostcardFavorite,
  onTogglePostcardFavorite,
}) => {
  const [heroTemplateIndex, setHeroTemplateIndex] = useState(0);
  const heroShowcaseList = postcards.slice(0, 4);
  const activeHeroTemplate = heroShowcaseList[heroTemplateIndex] ?? postcards[0];

  return (
    <div className="space-y-20 pb-20">
      {/* Split Hero Section */}
      <section className="relative border-b border-[#C9A55C]/15 pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Hero Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="font-editorial text-sm font-medium tracking-wide text-[#C9A55C]">
                💌 Our MemoryCard
              </div>

              <h1
                className="mt-4 font-editorial font-semibold leading-[1.28] text-[#F3E9D8]"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                পুরনো দিনের অনুভূতি,
                <br />
                আজকের ভালোবাসার জন্য।
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C8B8A2] sm:text-lg">
                আপনার প্রিয় মানুষটির জন্য তৈরি করুন একটি সুন্দর Memory Card।
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('generator')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C9A55C]/50 bg-[#7A1F2B] px-6 py-3.5 text-sm font-medium text-[#F3E9D8] shadow-lg transition-colors hover:bg-[#932736]"
                >
                  <Sparkles className="h-4 w-4 text-[#E3C27A]" />
                  <span>✨ মেমোরি কার্ড তৈরি করুন</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C9A55C]/30 bg-[#16100C] px-6 py-3.5 text-sm font-medium text-[#F3E9D8] transition-colors hover:border-[#C9A55C]/65 hover:bg-[#1E1611]"
                >
                  <ImageIcon className="h-4 w-4 text-[#C9A55C]" />
                  <span>🖼️ Gallery দেখুন</span>
                </button>
              </div>
            </div>

            {/* Right Hero Column: Vintage Postcard Preview */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="rounded-2xl border border-[#C9A55C]/25 bg-[#140F0C] p-3.5 shadow-2xl sm:p-5">
                <PostcardCanvas
                  template={activeHeroTemplate}
                  quoteText={activeHeroTemplate.defaultQuote}
                  recipient="প্রিয়তমা,"
                  sender="ইতি, তোমারই"
                  dateText="শ্রাবণ সন্ধ্যা · ১৯৭৪"
                  typography={{
                    fontFamily: activeHeroTemplate.style.fontFamily,
                    fontSize: 22,
                    isBold: false,
                    isItalic: false,
                    textAlign: 'center',
                    letterSpacing: 0.01,
                    lineHeight: 1.65,
                    textColor: activeHeroTemplate.style.textColor || '#F3E9D8',
                    textPosition: 'center',
                  }}
                  effect="warm-vintage"
                />

                {/* Preview switcher strip */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-2">
                    {heroShowcaseList.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHeroTemplateIndex(idx)}
                        className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                          idx === heroTemplateIndex
                            ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                            : 'bg-[#1C1510] text-[#9A8A76] hover:text-[#F3E9D8]'
                        }`}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onUseTemplate(activeHeroTemplate)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#E3C27A] hover:underline"
                  >
                    <span>এই ডিজাইন ব্যবহার করুন</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Global Search Bar directly below Hero */}
          <div className="mt-12 border-t border-[#C9A55C]/12 pt-10">
            <GlobalSearchBar
              onSelectPostcard={onUseTemplate}
              onSelectQuote={onUseQuote}
              onSelectCategory={onSelectCategory}
              onSelectGalleryItem={onSelectGalleryItem}
            />
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#F3E9D8] sm:text-3xl">
              ক্যাটাগরি বেছে নিন
            </h2>
            <p className="mt-1.5 text-sm text-[#B8A995]">
              আপনার মনের অনুভূতির সাথে মানানসই পোস্টকার্ড ও উক্তি খুঁজে নিন
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('categories')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E3C27A] hover:underline"
          >
            <span>সব ক্যাটাগরি দেখুন</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {MOOD_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group flex flex-col items-start justify-between rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-3.5 text-left transition-colors hover:border-[#C9A55C]/60 hover:bg-[#1C1510]"
            >
              <span className="text-xl" aria-hidden="true">
                {cat.emoji}
              </span>
              <span className="mt-2.5 text-sm font-medium text-[#F3E9D8] group-hover:text-[#E3C27A]">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Memory Card Collections */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {COLLECTION_SECTIONS.map((collection) => {
          const items = postcards
            .filter((p) => p.featuredCollections.includes(collection.key))
            .slice(0, 4);

          return (
            <section key={collection.key} className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C9A55C]/15 pb-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#F3E9D8]">
                    {collection.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#9A8A76]">{collection.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('postcards')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E3C27A] hover:underline"
                >
                  <span>আরও দেখুন</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((template) => (
                  <PostcardCardItem
                    key={`${collection.key}-${template.id}`}
                    template={template}
                    isFavorite={isPostcardFavorite(template.id)}
                    onToggleFavorite={onTogglePostcardFavorite}
                    onUseTemplate={onUseTemplate}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
