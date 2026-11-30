import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { postcards } from './data/postcards';
import { useFavorites } from './hooks/useFavorites';
import { FavoritesPage } from './pages/FavoritesPage';
import { GalleryPage } from './pages/GalleryPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { LibraryPage } from './pages/LibraryPage';
import { QuotesPage } from './pages/QuotesPage';
import { AppPage, GalleryItem, PostcardTemplate, RomanticQuote } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [generatorTemplate, setGeneratorTemplate] = useState<PostcardTemplate>(postcards[0]);
  const [generatorQuoteText, setGeneratorQuoteText] = useState<string | undefined>(undefined);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [galleryPreviewItem, setGalleryPreviewItem] = useState<GalleryItem | null>(null);

  const {
    favorites,
    totalCount,
    togglePostcardFavorite,
    toggleQuoteFavorite,
    toggleGalleryFavorite,
    isPostcardFavorite,
    isQuoteFavorite,
    isGalleryFavorite,
  } = useFavorites();

  const navigate = useCallback((page: AppPage) => {
    setCurrentPage(page);
    if (page !== 'categories' && page !== 'postcards') {
      setCategoryFilter('All');
    }
    if (page !== 'gallery') {
      setGalleryPreviewItem(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync document title for semantic clarity
  useEffect(() => {
    const titles: Record<AppPage, string> = {
      home: 'Our MemoryCard – প্রেমের উক্তি দিয়ে সুন্দর মেমোরি কার্ড তৈরি করুন',
      postcards: 'Postcard Library – Our MemoryCard',
      quotes: 'Romantic Bengali Quotes – Our MemoryCard',
      gallery: 'Vintage Quote Gallery – Our MemoryCard',
      categories: 'Categories – Our MemoryCard',
      favorites: 'আমার পছন্দ – Our MemoryCard',
      generator: 'Memory Card Generator – Our MemoryCard',
      privacy: 'Privacy Policy – Our MemoryCard',
      terms: 'Terms of Service – Our MemoryCard',
      contact: 'Contact – Our MemoryCard',
    };
    document.title = titles[currentPage];
  }, [currentPage]);

  const handleUseTemplate = useCallback((template: PostcardTemplate) => {
    setGeneratorTemplate(template);
    setGeneratorQuoteText(undefined);
    setCurrentPage('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUseQuote = useCallback((quote: RomanticQuote) => {
    // Pick a template matching the quote's category if available, else keep current
    const matchingTemplate = postcards.find((p) => p.category === quote.category);
    if (matchingTemplate) {
      setGeneratorTemplate(matchingTemplate);
    }
    setGeneratorQuoteText(quote.text);
    setCurrentPage('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback((categoryId: string) => {
    setCategoryFilter(categoryId);
    setCurrentPage('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectGalleryItem = useCallback((item: GalleryItem) => {
    setGalleryPreviewItem(item);
    setCurrentPage('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0B0806] text-[#F3E9D8] vintage-grain-bg">
      {/* Subtle archival film paper texture */}
      <div className="paper-noise pointer-events-none fixed inset-0 z-0 opacity-60" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          currentPage={currentPage}
          onNavigate={navigate}
          favoritesCount={totalCount}
        />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={navigate}
              onUseTemplate={handleUseTemplate}
              onUseQuote={handleUseQuote}
              onSelectCategory={handleSelectCategory}
              onSelectGalleryItem={handleSelectGalleryItem}
              isPostcardFavorite={isPostcardFavorite}
              onTogglePostcardFavorite={togglePostcardFavorite}
            />
          )}

          {(currentPage === 'postcards' || currentPage === 'categories') && (
            <LibraryPage
              key={`${currentPage}-${categoryFilter}`}
              mode={currentPage}
              initialMoodCategory={categoryFilter}
              onUseTemplate={handleUseTemplate}
              isPostcardFavorite={isPostcardFavorite}
              onTogglePostcardFavorite={togglePostcardFavorite}
            />
          )}

          {currentPage === 'quotes' && (
            <QuotesPage
              onUseQuote={handleUseQuote}
              isQuoteFavorite={isQuoteFavorite}
              onToggleQuoteFavorite={toggleQuoteFavorite}
            />
          )}

          {currentPage === 'gallery' && (
            <GalleryPage
              initialItem={galleryPreviewItem}
              isGalleryFavorite={isGalleryFavorite}
              onToggleGalleryFavorite={toggleGalleryFavorite}
            />
          )}

          {currentPage === 'favorites' && (
            <FavoritesPage
              favorites={favorites}
              onTogglePostcardFavorite={togglePostcardFavorite}
              onToggleQuoteFavorite={toggleQuoteFavorite}
              onToggleGalleryFavorite={toggleGalleryFavorite}
              onUseTemplate={handleUseTemplate}
              onUseQuote={handleUseQuote}
              onNavigate={navigate}
            />
          )}

          {currentPage === 'generator' && (
            <GeneratorPage
              initialTemplate={generatorTemplate}
              initialQuoteText={generatorQuoteText}
            />
          )}

          {(currentPage === 'privacy' ||
            currentPage === 'terms' ||
            currentPage === 'contact') && <InfoPage type={currentPage} />}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
}
