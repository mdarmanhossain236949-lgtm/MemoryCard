import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PostcardCardItem } from '../components/PostcardCardItem';
import { MOOD_CATEGORIES, TEMPLATE_THEME_CATEGORIES } from '../data/categories';
import { postcards } from '../data/postcards';
import { PostcardTemplate } from '../types';

interface LibraryPageProps {
  mode: 'postcards' | 'categories';
  initialMoodCategory?: string;
  onUseTemplate: (template: PostcardTemplate) => void;
  isPostcardFavorite: (id: string) => boolean;
  onTogglePostcardFavorite: (id: string) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({
  mode,
  initialMoodCategory = 'All',
  onUseTemplate,
  isPostcardFavorite,
  onTogglePostcardFavorite,
}) => {
  const [selectedMood, setSelectedMood] = useState<string>(initialMoodCategory);
  const [selectedTheme, setSelectedTheme] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredPostcards = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return postcards.filter((card) => {
      const matchesMood = selectedMood === 'All' || card.category === selectedMood;
      const matchesTheme =
        selectedTheme === 'All' || card.themeCategory === selectedTheme;
      const matchesQuery =
        !q ||
        card.title.toLowerCase().includes(q) ||
        card.titleBn.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q) ||
        card.themeCategory.toLowerCase().includes(q) ||
        card.defaultQuote.toLowerCase().includes(q) ||
        card.tags.some((t) => t.toLowerCase().includes(q));

      return matchesMood && matchesTheme && matchesQuery;
    });
  }, [selectedMood, selectedTheme, searchTerm]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-[#C9A55C]/15 pb-8">
        <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8] sm:text-4xl">
          {mode === 'categories'
            ? 'ক্যাটাগরি ও থিম আর্কাইভ'
            : 'পোস্টকার্ড টেমপ্লেট লাইব্রেরি'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B8A995]">
          পুরনো চিঠি, বর্ষা, জ্যোৎস্না রাত, রেলস্টেশন ও ভিন্টেজ ক্যাফের অসংখ্য ডিজাইন থেকে পছন্দের টেমপ্লেট বেছে নিন।
        </p>

        {/* Search Input */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A55C]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="টেমপ্লেট বা থিম খুঁজুন (যেমন: Rain, Railway, বৃষ্টি)..."
              className="w-full rounded-lg border border-[#C9A55C]/25 bg-[#140F0C] py-2.5 pl-10 pr-10 text-sm text-[#F3E9D8] placeholder-[#8C7D6B] focus:border-[#C9A55C] focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear filter search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8A76] hover:text-[#F3E9D8]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="text-xs tabular-nums text-[#9A8A76]">
            মোট {filteredPostcards.length}টি ডিজাইন পাওয়া গেছে
          </div>
        </div>

        {/* Bengali Mood Filter Tabs */}
        <div className="mt-6">
          <div className="mb-2 text-xs font-medium text-[#C9A55C]">
            অনুভূতি অনুযায়ী বাছাই করুন
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedMood('All')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedMood === 'All'
                  ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                  : 'border border-[#C9A55C]/20 bg-[#140F0C] text-[#C8B8A2] hover:border-[#C9A55C]/50'
              }`}
            >
              সবগুলো
            </button>
            {MOOD_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedMood(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedMood === cat.id
                    ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                    : 'border border-[#C9A55C]/20 bg-[#140F0C] text-[#C8B8A2] hover:border-[#C9A55C]/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 26 Template Theme Filter Bar */}
        <div className="mt-5">
          <div className="mb-2 text-xs font-medium text-[#C9A55C]">
            ভিন্টেজ থিম ক্যাটাগরি
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TEMPLATE_THEME_CATEGORIES.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setSelectedTheme(theme)}
                className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                  selectedTheme === theme
                    ? 'bg-[#C9A55C] font-semibold text-[#120D0A]'
                    : 'border border-[#C9A55C]/15 bg-[#120D0A] text-[#9A8A76] hover:border-[#C9A55C]/40 hover:text-[#F3E9D8]'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredPostcards.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-12 text-center">
          <p className="text-base text-[#C8B8A2]">
            নির্বাচিত ফিল্টারে কোনো পোস্টকার্ড পাওয়া যায়নি।
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedMood('All');
              setSelectedTheme('All');
              setSearchTerm('');
            }}
            className="mt-4 rounded-lg border border-[#C9A55C]/40 bg-[#1C1510] px-4 py-2 text-xs font-medium text-[#E3C27A] hover:bg-[#261D16]"
          >
            ফিল্টার রিসেট করুন
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPostcards.map((template) => (
            <PostcardCardItem
              key={template.id}
              template={template}
              isFavorite={isPostcardFavorite(template.id)}
              onToggleFavorite={onTogglePostcardFavorite}
              onUseTemplate={onUseTemplate}
            />
          ))}
        </div>
      )}
    </div>
  );
};
