import React, { useState } from 'react';
import { Heart, Menu, Sparkles, X } from 'lucide-react';
import { AppPage } from '../types';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  favoritesCount: number;
}

const NAV_LINKS: Array<{ page: AppPage; label: string }> = [
  { page: 'home', label: 'Home' },
  { page: 'postcards', label: 'Postcards' },
  { page: 'quotes', label: 'Quotes' },
  { page: 'gallery', label: 'Vintage Gallery' },
  { page: 'categories', label: 'Categories' },
  { page: 'favorites', label: 'Favorites' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  favoritesCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: AppPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A55C]/20 bg-[#0B0806]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap font-editorial text-lg font-semibold tracking-tight text-[#F3E9D8] transition-colors hover:text-[#E3C27A] sm:text-xl"
        >
          <span aria-hidden="true">💌</span>
          <span>Our MemoryCard</span>
        </button>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#E3C27A]'
                    : 'text-[#C8B8A2] hover:text-[#F3E9D8]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {item.label}
                  {item.page === 'favorites' && favoritesCount > 0 && (
                    <span className="tabular-nums text-xs text-[#C9A55C]">
                      ({favoritesCount})
                    </span>
                  )}
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-px bg-[#C9A55C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('generator')}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#C9A55C]/45 bg-[#7A1F2B] px-4 py-2 text-xs font-medium text-[#F3E9D8] transition-colors hover:bg-[#932736] sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E3C27A]" />
            <span>✨ Create Memory Card</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C9A55C]/25 bg-[#16100C] text-[#F3E9D8] transition-colors hover:border-[#C9A55C]/50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C9A55C]/15 bg-[#120D0A] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1D1510] text-[#E3C27A]'
                      : 'text-[#C8B8A2] hover:bg-[#19120E] hover:text-[#F3E9D8]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.page === 'favorites' && (
                    <span className="inline-flex items-center gap-1 tabular-nums text-xs text-[#C9A55C]">
                      <Heart className="h-3.5 w-3.5" />
                      {favoritesCount}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('generator')}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#C9A55C]/45 bg-[#7A1F2B] px-4 py-3 text-sm font-medium text-[#F3E9D8]"
            >
              <span>✨ Create Memory Card</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
