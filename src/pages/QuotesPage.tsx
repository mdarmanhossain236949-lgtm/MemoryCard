import React, { useMemo, useState } from 'react';
import { Heart, Search, X } from 'lucide-react';
import { MOOD_CATEGORIES } from '../data/categories';
import { quotes } from '../data/quotes';
import { RomanticQuote } from '../types';

interface QuotesPageProps {
  onUseQuote: (quote: RomanticQuote) => void;
  isQuoteFavorite: (id: string) => boolean;
  onToggleQuoteFavorite: (id: string) => void;
}

export const QuotesPage: React.FC<QuotesPageProps> = ({
  onUseQuote,
  isQuoteFavorite,
  onToggleQuoteFavorite,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredQuotes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return quotes.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesText =
        !q ||
        item.text.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesText;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-[#C9A55C]/15 pb-8">
        <h1 className="font-editorial text-3xl font-semibold text-[#F3E9D8] sm:text-4xl">
          বাংলা রোমান্টিক উক্তির সংগ্রহ
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#B8A995]">
          প্রেম, বিরহ, বর্ষা, চিঠি ও রাতের অনুভূতি নিয়ে সাজানো উক্তিসমূহ—পছন্দের উক্তিটি সরাসরি আপনার মেমোরি কার্ডে ব্যবহার করুন।
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A55C]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="উক্তি খুঁজুন (যেমন: বৃষ্টি, চিঠি, স্মৃতি)..."
              className="w-full rounded-lg border border-[#C9A55C]/25 bg-[#140F0C] py-2.5 pl-10 pr-10 text-sm text-[#F3E9D8] placeholder-[#8C7D6B] focus:border-[#C9A55C] focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear quote search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8A76] hover:text-[#F3E9D8]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="text-xs tabular-nums text-[#9A8A76]">
            মোট {filteredQuotes.length}টি উক্তি
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === 'All'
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
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                  : 'border border-[#C9A55C]/20 bg-[#140F0C] text-[#C8B8A2] hover:border-[#C9A55C]/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {filteredQuotes.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-12 text-center">
          <p className="text-base text-[#C8B8A2]">কোনো উক্তি পাওয়া যায়নি।</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredQuotes.map((quote) => {
            const fav = isQuoteFavorite(quote.id);
            return (
              <article
                key={quote.id}
                className="flex flex-col justify-between rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-6 transition-colors hover:border-[#C9A55C]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[#C9A55C]">{quote.category}</span>
                    <button
                      type="button"
                      onClick={() => onToggleQuoteFavorite(quote.id)}
                      aria-label={fav ? 'Remove quote from favorites' : 'Save quote to favorites'}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A55C]/20 bg-[#1A130F] transition-colors hover:border-[#C9A55C]/50"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          fav ? 'fill-[#B33946] text-[#B33946]' : 'text-[#C9A55C]'
                        }`}
                      />
                    </button>
                  </div>
                  <blockquote className="mt-4 font-editorial text-lg leading-relaxed text-[#F3E9D8]">
                    “{quote.text}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C9A55C]/12 pt-4">
                  <span className="text-xs text-[#8C7D6B]">
                    {quote.tags.slice(0, 3).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUseQuote(quote)}
                    className="rounded-lg border border-[#C9A55C]/35 bg-[#7A1F2B] px-3.5 py-1.5 text-xs font-medium text-[#F3E9D8] transition-colors hover:bg-[#932736]"
                  >
                    ব্যবহার করুন
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
