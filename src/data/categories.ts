import { ExportRatioKey, FontFamilyKey, VintageEffectKey } from '../types';

export interface MoodCategoryItem {
  id: string;
  label: string;
  emoji: string;
  name: string;
  description: string;
}

export const MOOD_CATEGORIES: MoodCategoryItem[] = [
  { id: 'প্রেম', label: '❤️ প্রেম', emoji: '❤️', name: 'প্রেম', description: 'চিরন্তন ভালোবাসার গভীর অনুভূতি' },
  { id: 'রোমান্টিক', label: '🌹 রোমান্টিক', emoji: '🌹', name: 'রোমান্টিক', description: 'গোলাপ ও মোমের আলোয় মোড়া মুহূর্ত' },
  { id: 'বিরহ', label: '💔 বিরহ', emoji: '💔', name: 'বিরহ', description: 'না বলা কথা আর নীরব অপেক্ষার গল্প' },
  { id: 'মিস করা', label: '🥺 মিস করা', emoji: '🥺', name: 'মিস করা', description: 'দূরত্বের মাঝেও প্রতি মুহূর্তের টান' },
  { id: 'বৃষ্টি', label: '🌧️ বৃষ্টি', emoji: '🌧️', name: 'বৃষ্টি', description: 'বর্ষার সন্ধ্যা আর পুরনো স্মৃতির ফোঁটা' },
  { id: 'রাতের অনুভূতি', label: '🌙 রাতের অনুভূতি', emoji: '🌙', name: 'রাতের অনুভূতি', description: 'জ্যোৎস্না ও নিস্তব্ধ রাতের চিঠি' },
  { id: 'প্রেমপত্র', label: '💌 প্রেমপত্র', emoji: '💌', name: 'প্রেমপত্র', description: 'হাতে লেখা পুরনো চিঠি ও খামের গন্ধ' },
  { id: 'প্রপোজ', label: '💍 প্রপোজ', emoji: '💍', name: 'প্রপোজ', description: 'হৃদয়ের প্রথম ও চিরদিনের প্রস্তাব' },
  { id: 'জন্মদিন', label: '🎂 জন্মদিন', emoji: '🎂', name: 'জন্মদিন', description: 'প্রিয় মানুষের বিশেষ দিনের শুভেচ্ছা' },
  { id: 'Anniversary', label: '💑 Anniversary', emoji: '💑', name: 'Anniversary', description: 'একসাথে পথচলার আরেকটি বছর' },
  { id: 'একতরফা প্রেম', label: '🖤 একতরফা প্রেম', emoji: '🖤', name: 'একতরফা প্রেম', description: 'নীরবে ভালোবেসে যাওয়ার কাব্য' },
  { id: 'স্মৃতি', label: '🌸 স্মৃতি', emoji: '🌸', name: 'স্মৃতি', description: 'সময়ের পাতায় জমে থাকা মধুর স্মৃতি' },
  { id: 'Classic Vintage', label: '🎞️ Classic Vintage', emoji: '🎞️', name: 'Classic Vintage', description: 'সাদা-কালো ও সেপিয়া যুগের আভিজাত্য' },
  { id: 'Bengali Vintage', label: '🇧🇩 Bengali Vintage', emoji: '🇧🇩', name: 'Bengali Vintage', description: 'পুরনো বাংলা সাহিত্য ও ডাকটিকিটের ছোঁয়া' },
];

export const TEMPLATE_THEME_CATEGORIES: string[] = [
  'All',
  'Romantic Couple',
  'Old Love Letter',
  'Rose',
  'Rain',
  'Umbrella',
  'Moonlight',
  'Railway Station',
  'Old Café',
  'Vintage House',
  'Cinema',
  'Nature',
  'Lake',
  'River',
  'Sunset',
  'Coffee',
  'Flowers',
  'Envelope',
  'Old Paper',
  'Newspaper',
  'Film Photography',
  'Bengali Vintage',
  'Sad Love',
  'Long Distance',
  'Proposal',
  'Anniversary',
  'Valentine',
];

export interface FontStyleOption {
  key: FontFamilyKey;
  label: string;
  labelBn: string;
  cssClass: string;
  fontFamilyCss: string;
}

export const FONT_STYLES: FontStyleOption[] = [
  {
    key: 'elegant-bengali',
    label: 'Elegant Bengali',
    labelBn: 'এলিগ্যান্ট বাংলা',
    cssClass: 'font-pc-elegant-bengali',
    fontFamilyCss: "'Noto Serif Bengali', 'Cormorant Garamond', Georgia, serif",
  },
  {
    key: 'handwritten',
    label: 'Handwritten',
    labelBn: 'হাতের লেখা',
    cssClass: 'font-pc-handwritten',
    fontFamilyCss: "'Atma', 'Galada', cursive",
  },
  {
    key: 'vintage-serif',
    label: 'Vintage Serif',
    labelBn: 'ভিন্টেজ সেরিফ',
    cssClass: 'font-pc-vintage-serif',
    fontFamilyCss: "'Playfair Display', 'Noto Serif Bengali', Georgia, serif",
  },
  {
    key: 'typewriter',
    label: 'Typewriter',
    labelBn: 'টাইপরাইটার',
    cssClass: 'font-pc-typewriter',
    fontFamilyCss: "'Special Elite', 'Tiro Bangla', monospace",
  },
  {
    key: 'classic',
    label: 'Classic',
    labelBn: 'ক্ল্যাসিক',
    cssClass: 'font-pc-classic',
    fontFamilyCss: "'Cormorant Garamond', 'Tiro Bangla', Georgia, serif",
  },
  {
    key: 'calligraphy',
    label: 'Calligraphy',
    labelBn: 'ক্যালিগ্রাফি',
    cssClass: 'font-pc-calligraphy',
    fontFamilyCss: "'Galada', 'Great Vibes', cursive",
  },
  {
    key: 'old-newspaper',
    label: 'Old Newspaper',
    labelBn: 'পুরনো সংবাদপত্র',
    cssClass: 'font-pc-old-newspaper',
    fontFamilyCss: "'Tiro Bangla', 'Playfair Display', Georgia, serif",
  },
];

export interface VintageEffectOption {
  key: VintageEffectKey;
  label: string;
  labelBn: string;
}

export const VINTAGE_EFFECTS: VintageEffectOption[] = [
  { key: 'original', label: 'Original', labelBn: 'মূল রূপ' },
  { key: 'sepia', label: 'Sepia', labelBn: 'সেপিয়া' },
  { key: 'old-paper', label: 'Old Paper', labelBn: 'পুরনো কাগজ' },
  { key: 'faded', label: 'Faded', labelBn: 'মলিন স্মৃতি' },
  { key: 'black-white', label: 'Black & White', labelBn: 'সাদা-কালো' },
  { key: 'film-grain', label: 'Film Grain', labelBn: 'ফিল্ম গ্রেইন' },
  { key: 'dust', label: 'Dust', labelBn: 'ধূলিকণা' },
  { key: 'scratch', label: 'Scratch', labelBn: 'পুরনো দাগ' },
  { key: 'coffee-stain', label: 'Coffee Stain', labelBn: 'কফির দাগ' },
  { key: 'warm-vintage', label: 'Warm Vintage', labelBn: 'উষ্ণ ভিন্টেজ' },
];

export const TEXT_COLOR_SWATCHES: Array<{ name: string; hex: string }> = [
  { name: 'Warm Cream', hex: '#F3E9D8' },
  { name: 'Antique Ivory', hex: '#FFF7E8' },
  { name: 'Antique Gold', hex: '#E3C27A' },
  { name: 'Soft Blush', hex: '#F2D0C9' },
  { name: 'Parchment Sepia', hex: '#D8C3A5' },
  { name: 'Deep Charcoal', hex: '#231A14' },
  { name: 'Burgundy Ink', hex: '#7A1F2B' },
];

export interface ExportRatioOption {
  key: ExportRatioKey;
  label: string;
  dimensions: string;
  aspectCss: string;
  exportWidth: number;
  exportHeight: number;
}

export const EXPORT_RATIOS: ExportRatioOption[] = [
  {
    key: 'postcard',
    label: 'Postcard',
    dimensions: '4:3',
    aspectCss: '4 / 3',
    exportWidth: 1600,
    exportHeight: 1200,
  },
  {
    key: 'instagram-square',
    label: 'Instagram Square',
    dimensions: '1:1',
    aspectCss: '1 / 1',
    exportWidth: 1440,
    exportHeight: 1440,
  },
  {
    key: 'instagram-story',
    label: 'Instagram Story',
    dimensions: '9:16',
    aspectCss: '9 / 16',
    exportWidth: 1080,
    exportHeight: 1920,
  },
  {
    key: 'facebook-post',
    label: 'Facebook Post',
    dimensions: '16:9',
    aspectCss: '16 / 9',
    exportWidth: 1920,
    exportHeight: 1080,
  },
  {
    key: 'whatsapp-status',
    label: 'WhatsApp Status',
    dimensions: '9:16',
    aspectCss: '9 / 16',
    exportWidth: 1080,
    exportHeight: 1920,
  },
];
