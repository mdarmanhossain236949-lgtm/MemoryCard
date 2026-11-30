import { useCallback, useEffect, useState } from 'react';
import { FavoritesState } from '../types';

const STORAGE_KEY = 'our_memorycard_favorites_v1';

const DEFAULT_FAVORITES: FavoritesState = {
  postcards: [],
  quotes: [],
  gallery: [],
};

function loadFavorites(): FavoritesState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_FAVORITES;
    const parsed = JSON.parse(raw) as Partial<FavoritesState>;
    return {
      postcards: Array.isArray(parsed.postcards) ? parsed.postcards : [],
      quotes: Array.isArray(parsed.quotes) ? parsed.quotes : [],
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
    };
  } catch {
    return DEFAULT_FAVORITES;
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoritesState>(() => loadFavorites());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [favorites]);

  const togglePostcardFavorite = useCallback((id: string) => {
    setFavorites((prev) => ({
      ...prev,
      postcards: prev.postcards.includes(id)
        ? prev.postcards.filter((item) => item !== id)
        : [...prev.postcards, id],
    }));
  }, []);

  const toggleQuoteFavorite = useCallback((id: string) => {
    setFavorites((prev) => ({
      ...prev,
      quotes: prev.quotes.includes(id)
        ? prev.quotes.filter((item) => item !== id)
        : [...prev.quotes, id],
    }));
  }, []);

  const toggleGalleryFavorite = useCallback((id: string) => {
    setFavorites((prev) => ({
      ...prev,
      gallery: prev.gallery.includes(id)
        ? prev.gallery.filter((item) => item !== id)
        : [...prev.gallery, id],
    }));
  }, []);

  const isPostcardFavorite = useCallback(
    (id: string) => favorites.postcards.includes(id),
    [favorites.postcards]
  );

  const isQuoteFavorite = useCallback(
    (id: string) => favorites.quotes.includes(id),
    [favorites.quotes]
  );

  const isGalleryFavorite = useCallback(
    (id: string) => favorites.gallery.includes(id),
    [favorites.gallery]
  );

  const totalCount =
    favorites.postcards.length + favorites.quotes.length + favorites.gallery.length;

  return {
    favorites,
    totalCount,
    togglePostcardFavorite,
    toggleQuoteFavorite,
    toggleGalleryFavorite,
    isPostcardFavorite,
    isQuoteFavorite,
    isGalleryFavorite,
  };
}
