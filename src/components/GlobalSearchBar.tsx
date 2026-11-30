import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { MOOD_CATEGORIES } from '../data/categories';
import { gallery } from '../data/gallery';
import { postcards } from '../data/postcards';
import { quotes } from '../data/quotes';
import { GalleryItem, PostcardTemplate, RomanticQuote } from '../types';

interface GlobalSearchBarProps {
  onSelectPostcard: (template: PostcardTemplate) => void;
  onSelectQuote: (quote: RomanticQuote) => void;
  onSelectCategory: (categoryId: string) => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  onSelectPostcard,
  onSelectQuote,
  onSelectCategory,
  onSelectGalleryItem,
}) => {
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        postcards: [],
        quotes: [],
        categories: [],
        gallery: [],
      };
    }

    const matchedPostcards = postcards.filter(
      (p) =>
        p.title.toLowerCase().includes(trimmed) ||
        p.titleBn.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.themeCategory.toLowerCase().includes(trimmed) ||
        p.defaultQuote.toLowerCase().includes(trimmed) ||
        p.tags.some((t) => t.toLowerCase().includes(trimmed))
    );

    const matchedQuotes = quotes.filter(
      (q) =>
        q.text.toLowerCase().includes(trimmed) ||
        q.category.toLowerCase().includes(trimmed) ||
        q.tags.some((t) => t.toLowerCase().includes(trimmed))
    );

    const matchedCategories = MOOD_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.label.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed)
    );

    const matchedGallery = gallery.filter(
      (g) =>
        g.title.toLowerCase().includes(trimmed) ||
        g.quoteText.toLowerCase().includes(trimmed) ||
        g.category.toLowerCase().includes(trimmed)
    );

    return {
      postcards: matchedPostcards.slice(0, 6),
      quotes: matchedQuotes.slice(0, 6),
      categories: matchedCategories.slice(0, 4),
      gallery: matchedGallery.slice(0, 4),
    };
  }, [trimmed]);

  const totalMatches =
    results.postcards.length +
    results.quotes.length +
    results.categories.length +
    results.gallery.length;

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#C9A55C]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="উক্তি বা পোস্টকার্ড খুঁজুন..."
          aria-label="Global search for quotes, postcards, categories, and gallery"
          className="w-full rounded-xl border border-[#C9A55C]/30 bg-[#140F0C] py-3.5 pl-11 pr-11 text-sm text-[#F3E9D8] placeholder-[#9A8A76] shadow-lg transition-colors focus:border-[#C9A55C] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-md text-[#9A8A76] hover:bg-[#1E1611] hover:text-[#F3E9D8]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Instant Grouped Search Results Panel */}
      {trimmed.length > 0 && (
        <div className="mt-3 rounded-xl border border-[#C9A55C]/30 bg-[#140F0C] p-4 shadow-2xl sm:p-5">
          {totalMatches === 0 ? (
            <p className="py-4 text-center text-sm text-[#B8A995]">
              “{query}” এর জন্য কোনো পোস্টকার্ড বা উক্তি পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন (যেমন: বৃষ্টি, চিঠি, রাত, গোলাপ)।
            </p>
          ) : (
            <div className="space-y-5">
              {results.categories.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-medium text-[#C9A55C]">
                    ক্যাটাগরি ({results.categories.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {results.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setQuery('');
                          onSelectCategory(cat.id);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-3 py-1.5 text-xs text-[#F3E9D8] transition-colors hover:border-[#C9A55C] hover:text-[#E3C27A]"
                      >
                        <span>{cat.label}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.postcards.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-medium text-[#C9A55C]">
                    পোস্টকার্ড টেমপ্লেট ({results.postcards.length})
                  </h4>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {results.postcards.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => {
                          setQuery('');
                          onSelectPostcard(card);
                        }}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#C9A55C]/15 bg-[#1A130F] px-3.5 py-2.5 text-left transition-colors hover:border-[#C9A55C]/50 hover:bg-[#211813]"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[#F3E9D8]">
                            {card.titleBn}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-[#9A8A76]">
                            {card.category} · {card.themeCategory}
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-[#E3C27A]">
                          ব্যবহার করুন
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.quotes.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-medium text-[#C9A55C]">
                    প্রেমের উক্তি ({results.quotes.length})
                  </h4>
                  <div className="space-y-2">
                    {results.quotes.map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setQuery('');
                          onSelectQuote(q);
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-lg border border-[#C9A55C]/15 bg-[#1A130F] px-3.5 py-2.5 text-left transition-colors hover:border-[#C9A55C]/50"
                      >
                        <div className="min-w-0">
                          <p className="line-clamp-1 text-sm text-[#F3E9D8]">“{q.text}”</p>
                          <p className="mt-0.5 text-xs text-[#9A8A76]">{q.category}</p>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-[#E3C27A]">
                          ব্যবহার করুন
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.gallery.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-medium text-[#C9A55C]">
                    Vintage Gallery ({results.gallery.length})
                  </h4>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {results.gallery.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          setQuery('');
                          onSelectGalleryItem(g);
                        }}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#C9A55C]/15 bg-[#1A130F] px-3.5 py-2.5 text-left transition-colors hover:border-[#C9A55C]/50"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm text-[#F3E9D8]">{g.quoteText}</p>
                          <p className="mt-0.5 text-xs text-[#9A8A76]">{g.category}</p>
                        </div>
                        <span className="shrink-0 text-xs font-medium text-[#E3C27A]">
                          দেখুন
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
