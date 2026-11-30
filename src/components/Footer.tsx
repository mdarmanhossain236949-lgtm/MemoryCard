import React from 'react';
import { AppPage } from '../types';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const links: Array<{ page: AppPage; label: string }> = [
    { page: 'home', label: 'Home' },
    { page: 'postcards', label: 'Postcards' },
    { page: 'quotes', label: 'Quotes' },
    { page: 'gallery', label: 'Gallery' },
    { page: 'privacy', label: 'Privacy Policy' },
    { page: 'terms', label: 'Terms' },
    { page: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-[#C9A55C]/20 bg-[#0A0705] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-editorial text-xl font-semibold text-[#F3E9D8] transition-colors hover:text-[#E3C27A]"
            >
              💌 Our MemoryCard
            </button>
            <p className="mt-2 text-sm text-[#B8A995]">
              পুরনো দিনের অনুভূতি, আজকের ভালোবাসার জন্য।
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
            aria-label="Footer Navigation"
          >
            {links.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="whitespace-nowrap text-sm text-[#C8B8A2] transition-colors hover:text-[#E3C27A]"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#C9A55C]/12 pt-6 text-xs text-[#8C7D6B] sm:flex-row sm:items-center">
          <p>© {year} Our MemoryCard. All rights reserved.</p>
          <p>Vintage Love Postcard &amp; Memory Card Archive</p>
        </div>
      </div>
    </footer>
  );
};
