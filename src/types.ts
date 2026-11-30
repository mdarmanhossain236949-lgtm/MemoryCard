export type AppPage =
  | 'home'
  | 'postcards'
  | 'quotes'
  | 'gallery'
  | 'categories'
  | 'favorites'
  | 'generator'
  | 'privacy'
  | 'terms'
  | 'contact';

export type FontFamilyKey =
  | 'elegant-bengali'
  | 'handwritten'
  | 'vintage-serif'
  | 'typewriter'
  | 'classic'
  | 'calligraphy'
  | 'old-newspaper';

export type TextAlignOption = 'left' | 'center' | 'right';
export type TextPositionOption = 'top' | 'center' | 'bottom';
export type BorderStyleOption = 'classic' | 'ornate-gold' | 'letter-frame' | 'film-strip' | 'minimal-cream';

export type VintageEffectKey =
  | 'original'
  | 'sepia'
  | 'old-paper'
  | 'faded'
  | 'black-white'
  | 'film-grain'
  | 'dust'
  | 'scratch'
  | 'coffee-stain'
  | 'warm-vintage';

export type ExportRatioKey =
  | 'postcard'
  | 'instagram-square'
  | 'instagram-story'
  | 'facebook-post'
  | 'whatsapp-status';

export type ExportFormat = 'png' | 'jpg';

export type ArtworkSceneKey =
  | 'rainy-lane'
  | 'love-letter'
  | 'moonlight-lake'
  | 'railway-station'
  | 'old-cafe'
  | 'rose-bouquet'
  | 'couple-silhouette'
  | 'monsoon-umbrella'
  | 'vintage-house'
  | 'classic-cinema'
  | 'autumn-nature'
  | 'quiet-river'
  | 'golden-sunset'
  | 'jasmine-flowers'
  | 'sealed-envelope'
  | 'aged-parchment'
  | 'heritage-newspaper'
  | 'film-reel'
  | 'bengali-courtyard'
  | 'long-distance-stars'
  | 'proposal-ring'
  | 'valentine-candle';

export interface PostcardStyleConfig {
  fontFamily: FontFamilyKey;
  textPosition: TextPositionOption;
  borderStyle: BorderStyleOption;
  textColor?: string;
}

export interface PostcardTemplate {
  id: string;
  title: string;
  titleBn: string;
  category: string; // Primary Bengali mood category
  themeCategory: string; // English/Template library category
  tags: string[];
  image?: string; // Optional static image path (e.g., /src/assets/images/... or /assets/postcards/...)
  scene: ArtworkSceneKey; // Rich layered archival SVG/CSS artwork scene fallback/renderer
  palette: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    glow: string;
  };
  defaultQuote: string;
  featuredCollections: Array<'popular' | 'new' | 'romantic' | 'rainy' | 'letter'>;
  style: PostcardStyleConfig;
}

export interface RomanticQuote {
  id: string;
  text: string;
  category: string;
  authorNote?: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  quoteText: string;
  subText?: string;
  category: string;
  image?: string;
  scene: ArtworkSceneKey;
  palette: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    glow: string;
  };
  language: 'bn' | 'en';
}

export interface CustomTypographySettings {
  fontFamily: FontFamilyKey;
  fontSize: number;
  isBold: boolean;
  isItalic: boolean;
  textAlign: TextAlignOption;
  letterSpacing: number;
  lineHeight: number;
  textColor: string;
  textPosition: TextPositionOption;
}

export interface FavoritesState {
  postcards: string[];
  quotes: string[];
  gallery: string[];
}
