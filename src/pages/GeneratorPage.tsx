import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Dices,
  Download,
  Italic,
  RotateCcw,
} from 'lucide-react';
import { PostcardArtwork } from '../components/PostcardArtwork';
import { PostcardCanvas } from '../components/PostcardCanvas';
import { SponsorDownloadModal } from '../components/SponsorDownloadModal';
import {
  EXPORT_RATIOS,
  FONT_STYLES,
  MOOD_CATEGORIES,
  TEXT_COLOR_SWATCHES,
  VINTAGE_EFFECTS,
} from '../data/categories';
import { postcards } from '../data/postcards';
import { quotes } from '../data/quotes';
import {
  BorderStyleOption,
  CustomTypographySettings,
  ExportFormat,
  ExportRatioKey,
  PostcardTemplate,
  RomanticQuote,
  TextPositionOption,
  VintageEffectKey,
} from '../types';
import { exportCardAsImage } from '../utils/exportCard';

interface GeneratorPageProps {
  initialTemplate: PostcardTemplate;
  initialQuoteText?: string;
}

type StudioTab = 'design' | 'quotes' | 'custom' | 'style';

const DEFAULT_TYPOGRAPHY: CustomTypographySettings = {
  fontFamily: 'elegant-bengali',
  fontSize: 23,
  isBold: false,
  isItalic: false,
  textAlign: 'center',
  letterSpacing: 0.01,
  lineHeight: 1.65,
  textColor: '#F3E9D8',
  textPosition: 'center',
};

const BORDER_OPTIONS: Array<{ key: BorderStyleOption; label: string }> = [
  { key: 'classic', label: 'Classic Gold' },
  { key: 'ornate-gold', label: 'Ornate Double' },
  { key: 'letter-frame', label: 'Air Mail' },
  { key: 'film-strip', label: 'Cinema Strip' },
  { key: 'minimal-cream', label: 'Minimal Ivory' },
];

export const GeneratorPage: React.FC<GeneratorPageProps> = ({
  initialTemplate,
  initialQuoteText,
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<PostcardTemplate>(initialTemplate);
  const [quoteText, setQuoteText] = useState<string>(
    initialQuoteText || initialTemplate.defaultQuote
  );
  const [recipient, setRecipient] = useState<string>('প্রিয়তমা,');
  const [sender, setSender] = useState<string>('ইতি, তোমার...');
  const [dateText, setDateText] = useState<string>('');

  // Draft inputs for Step 3 ("✍️ নিজের মনের কথা লিখুন" + "লেখাটি ব্যবহার করুন")
  const [draftRecipient, setDraftRecipient] = useState<string>('প্রিয়তমা,');
  const [draftQuote, setDraftQuote] = useState<string>(
    initialQuoteText || initialTemplate.defaultQuote
  );
  const [draftSender, setDraftSender] = useState<string>('ইতি, তোমার...');
  const [draftDate, setDraftDate] = useState<string>('');
  const [appliedNotice, setAppliedNotice] = useState<boolean>(false);

  const [typography, setTypography] = useState<CustomTypographySettings>({
    ...DEFAULT_TYPOGRAPHY,
    fontFamily: initialTemplate.style.fontFamily,
    textPosition: initialTemplate.style.textPosition,
    textColor: initialTemplate.style.textColor || '#F3E9D8',
  });
  const [effect, setEffect] = useState<VintageEffectKey>('warm-vintage');
  const [borderStyle, setBorderStyle] = useState<BorderStyleOption>(
    initialTemplate.style.borderStyle
  );
  const [exportRatio, setExportRatio] = useState<ExportRatioKey>('postcard');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');

  const [activeTab, setActiveTab] = useState<StudioTab>('design');
  const [designFilter, setDesignFilter] = useState<string>('All');
  const [quoteFilter, setQuoteFilter] = useState<string>('All');

  const [isSponsorModalOpen, setIsSponsorModalOpen] = useState<boolean>(false);

  // Separate dedicated export node sized cleanly to the chosen aspect ratio
  const exportCanvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedTemplate(initialTemplate);
    const nextText = initialQuoteText || initialTemplate.defaultQuote;
    setQuoteText(nextText);
    setDraftQuote(nextText);
    setBorderStyle(initialTemplate.style.borderStyle);
    setTypography((prev) => ({
      ...prev,
      fontFamily: initialTemplate.style.fontFamily,
      textPosition: initialTemplate.style.textPosition,
      textColor: initialTemplate.style.textColor || '#F3E9D8',
    }));
  }, [initialTemplate, initialQuoteText]);

  const filteredDesigns = useMemo(() => {
    if (designFilter === 'All') return postcards;
    return postcards.filter((p) => p.category === designFilter);
  }, [designFilter]);

  const filteredQuotes = useMemo(() => {
    if (quoteFilter === 'All') return quotes;
    return quotes.filter((q) => q.category === quoteFilter);
  }, [quoteFilter]);

  const handleSelectDesign = (template: PostcardTemplate) => {
    setSelectedTemplate(template);
    setBorderStyle(template.style.borderStyle);
    setTypography((prev) => ({
      ...prev,
      fontFamily: template.style.fontFamily,
      textPosition: template.style.textPosition,
      textColor: template.style.textColor || '#F3E9D8',
    }));
  };

  const handleUseQuote = (quote: RomanticQuote) => {
    setQuoteText(quote.text);
    setDraftQuote(quote.text);
  };

  const handleApplyCustomMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setRecipient(draftRecipient);
    setQuoteText(draftQuote.trim() || selectedTemplate.defaultQuote);
    setSender(draftSender);
    setDateText(draftDate);
    setAppliedNotice(true);
    window.setTimeout(() => setAppliedNotice(false), 2000);
  };

  const handleSurpriseMe = () => {
    const randomTemplate = postcards[Math.floor(Math.random() * postcards.length)];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const randomFont = FONT_STYLES[Math.floor(Math.random() * FONT_STYLES.length)];
    const effectsPool: VintageEffectKey[] = [
      'warm-vintage',
      'sepia',
      'old-paper',
      'film-grain',
      'faded',
    ];
    const randomEffect = effectsPool[Math.floor(Math.random() * effectsPool.length)];

    setSelectedTemplate(randomTemplate);
    setBorderStyle(randomTemplate.style.borderStyle);
    setQuoteText(randomQuote.text);
    setDraftQuote(randomQuote.text);
    setEffect(randomEffect);
    setTypography((prev) => ({
      ...prev,
      fontFamily: randomFont.key,
      textColor: '#F3E9D8',
      textPosition: randomTemplate.style.textPosition,
    }));
  };

  const handleResetTextStyle = () => {
    setTypography({
      ...DEFAULT_TYPOGRAPHY,
      fontFamily: selectedTemplate.style.fontFamily,
      textPosition: selectedTemplate.style.textPosition,
      textColor: selectedTemplate.style.textColor || '#F3E9D8',
    });
    setBorderStyle(selectedTemplate.style.borderStyle);
    setEffect('warm-vintage');
  };

  const handleConfirmDownload = async () => {
    if (!exportCanvasRef.current) return;
    await exportCardAsImage({
      element: exportCanvasRef.current,
      filename: `our-memorycard-${selectedTemplate.id}-${exportRatio}`,
      format: exportFormat,
    });
  };

  const activeRatioObj =
    EXPORT_RATIOS.find((r) => r.key === exportRatio) ?? EXPORT_RATIOS[0];

  const isPortraitRatio =
    exportRatio === 'instagram-story' || exportRatio === 'whatsapp-status';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 sm:py-12 lg:px-8 lg:pb-16">
      {/* Studio Header */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#C9A55C]/15 pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F3E9D8] sm:text-3xl">
            💌 Our MemoryCard Generator
          </h1>
          <p className="mt-1 text-sm text-[#B8A995]">
            ডিজাইন নির্বাচন করুন, উক্তি বা নিজের মনের কথা লিখুন এবং HD মেমোরি কার্ড ডাউনলোড করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={handleSurpriseMe}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#C9A55C]/45 bg-[#1A130F] px-4 py-2.5 text-sm font-medium text-[#E3C27A] transition-colors hover:border-[#C9A55C] hover:bg-[#241A14]"
        >
          <Dices className="h-4 w-4" />
          <span>🎲 Surprise Me</span>
        </button>
      </div>

      {/* Main 2-Column Generator Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Live Postcard Preview & Export Controls */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24 space-y-5">
            {/* Aspect Ratio Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] p-3">
              <span className="text-xs font-medium text-[#C9A55C]">Export Size</span>
              <div className="flex flex-wrap gap-1.5">
                {EXPORT_RATIOS.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setExportRatio(r.key)}
                    className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                      exportRatio === r.key
                        ? 'bg-[#7A1F2B] font-medium text-[#F3E9D8]'
                        : 'bg-[#1C1510] text-[#9A8A76] hover:text-[#F3E9D8]'
                    }`}
                  >
                    {r.label} ({r.dimensions})
                  </button>
                ))}
              </div>
            </div>

            {/* Live Preview Frame */}
            <div className="flex items-center justify-center rounded-2xl border border-[#C9A55C]/25 bg-[#120D0A] p-4 shadow-2xl sm:p-6">
              <div
                className={`w-full transition-all ${
                  isPortraitRatio ? 'max-w-[330px]' : 'max-w-full'
                }`}
              >
                <PostcardCanvas
                  template={selectedTemplate}
                  quoteText={quoteText}
                  recipient={recipient}
                  sender={sender}
                  dateText={dateText}
                  typography={typography}
                  effect={effect}
                  borderStyle={borderStyle}
                  exportRatio={exportRatio}
                />
              </div>
            </div>

            {/* Desktop Export Format + Primary Download Button */}
            <div className="hidden flex-col gap-3 rounded-xl border border-[#C9A55C]/25 bg-[#140F0C] p-4 sm:flex">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-[#C8B8A2]">
                  ফরম্যাট নির্বাচন করুন ({activeRatioObj.label})
                </span>
                <div className="flex items-center gap-1 rounded-lg bg-[#0E0A08] p-1">
                  {(['png', 'jpg'] as ExportFormat[]).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setExportFormat(fmt)}
                      className={`rounded-md px-3 py-1 text-xs font-semibold uppercase transition-colors ${
                        exportFormat === fmt
                          ? 'bg-[#C9A55C] text-[#120D0A]'
                          : 'text-[#9A8A76] hover:text-[#F3E9D8]'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsSponsorModalOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#C9A55C]/50 bg-[#7A1F2B] px-5 py-3.5 text-sm font-semibold text-[#F3E9D8] shadow-lg transition-colors hover:bg-[#932736]"
              >
                <Download className="h-4 w-4 text-[#E3C27A]" />
                <span>⬇️ HD মেমোরি কার্ড ডাউনলোড করুন</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: 4-Step Customization Panel */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#C9A55C]/22 bg-[#140F0C] p-4 sm:p-6">
            {/* Step Tabs */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#0D0907] p-1.5 sm:grid-cols-4">
              {[
                { key: 'design', label: '১. ডিজাইন' },
                { key: 'quotes', label: '২. উক্তি' },
                { key: 'custom', label: '৩. নিজের লেখা' },
                { key: 'style', label: '৪. স্টাইল ও ইফেক্ট' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key as StudioTab)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    activeTab === t.key
                      ? 'bg-[#7A1F2B] text-[#F3E9D8]'
                      : 'text-[#B8A995] hover:text-[#F3E9D8]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* STEP 1: SELECT A DESIGN */}
            {activeTab === 'design' && (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-editorial text-lg font-semibold text-[#F3E9D8]">
                    Step 1: একটি পোস্টকার্ড ডিজাইন বেছে নিন
                  </h2>
                  <select
                    value={designFilter}
                    onChange={(e) => setDesignFilter(e.target.value)}
                    aria-label="Filter designs by mood category"
                    className="rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-3 py-1.5 text-xs text-[#F3E9D8] focus:border-[#C9A55C] focus:outline-none"
                  >
                    <option value="All">সব ক্যাটাগরি</option>
                    {MOOD_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid max-h-[520px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
                  {filteredDesigns.map((item) => {
                    const isSelected = item.id === selectedTemplate.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectDesign(item)}
                        className={`group overflow-hidden rounded-xl border text-left transition-colors ${
                          isSelected
                            ? 'border-[#C9A55C] bg-[#211812]'
                            : 'border-[#C9A55C]/18 bg-[#18120E] hover:border-[#C9A55C]/50'
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <PostcardArtwork
                            image={item.image}
                            alt={item.titleBn}
                            scene={item.scene}
                            palette={item.palette}
                          />
                        </div>
                        <div className="p-2.5">
                          <div className="truncate text-xs font-medium text-[#F3E9D8]">
                            {item.titleBn}
                          </div>
                          <div className="mt-0.5 truncate text-[11px] text-[#9A8A76]">
                            {item.category}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: SELECT A QUOTE */}
            {activeTab === 'quotes' && (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-editorial text-lg font-semibold text-[#F3E9D8]">
                    Step 2: রেডিমেড বাংলা উক্তি বেছে নিন
                  </h2>
                  <select
                    value={quoteFilter}
                    onChange={(e) => setQuoteFilter(e.target.value)}
                    aria-label="Filter quotes by category"
                    className="rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-3 py-1.5 text-xs text-[#F3E9D8] focus:border-[#C9A55C] focus:outline-none"
                  >
                    <option value="All">সব ক্যাটাগরি</option>
                    {MOOD_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="max-h-[520px] space-y-2.5 overflow-y-auto pr-1">
                  {filteredQuotes.map((q) => {
                    const active = quoteText === q.text;
                    return (
                      <div
                        key={q.id}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                          active
                            ? 'border-[#C9A55C] bg-[#211812]'
                            : 'border-[#C9A55C]/15 bg-[#18120E] hover:border-[#C9A55C]/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[11px] text-[#C9A55C]">{q.category}</div>
                          <p className="mt-1 text-sm leading-relaxed text-[#F3E9D8]">
                            “{q.text}”
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleUseQuote(q)}
                          className="shrink-0 rounded-lg border border-[#C9A55C]/35 bg-[#7A1F2B] px-3 py-1.5 text-xs font-medium text-[#F3E9D8] hover:bg-[#932736]"
                        >
                          ব্যবহার করুন
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: CUSTOM MESSAGE */}
            {activeTab === 'custom' && (
              <form onSubmit={handleApplyCustomMessage} className="mt-6 space-y-4">
                <h2 className="font-editorial text-lg font-semibold text-[#F3E9D8]">
                  ✍️ নিজের মনের কথা লিখুন
                </h2>

                <div>
                  <label
                    htmlFor="pc-recipient"
                    className="mb-1.5 block text-xs font-medium text-[#C8B8A2]"
                  >
                    প্রাপক:
                  </label>
                  <input
                    id="pc-recipient"
                    type="text"
                    value={draftRecipient}
                    onChange={(e) => {
                      setDraftRecipient(e.target.value);
                      setRecipient(e.target.value);
                    }}
                    placeholder="প্রিয়তমা"
                    className="w-full rounded-lg border border-[#C9A55C]/25 bg-[#0E0A08] px-3.5 py-2.5 text-sm text-[#F3E9D8] placeholder-[#7C6D5D] focus:border-[#C9A55C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pc-main-text"
                    className="mb-1.5 block text-xs font-medium text-[#C8B8A2]"
                  >
                    মূল লেখা:
                  </label>
                  <textarea
                    id="pc-main-text"
                    rows={4}
                    value={draftQuote}
                    onChange={(e) => {
                      setDraftQuote(e.target.value);
                      setQuoteText(e.target.value);
                    }}
                    placeholder="এখানে আপনার নিজের লেখা লিখুন..."
                    className="w-full rounded-lg border border-[#C9A55C]/25 bg-[#0E0A08] px-3.5 py-2.5 text-sm leading-relaxed text-[#F3E9D8] placeholder-[#7C6D5D] focus:border-[#C9A55C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pc-sender"
                      className="mb-1.5 block text-xs font-medium text-[#C8B8A2]"
                    >
                      প্রেরক:
                    </label>
                    <input
                      id="pc-sender"
                      type="text"
                      value={draftSender}
                      onChange={(e) => {
                        setDraftSender(e.target.value);
                        setSender(e.target.value);
                      }}
                      placeholder="ইতি, তোমার..."
                      className="w-full rounded-lg border border-[#C9A55C]/25 bg-[#0E0A08] px-3.5 py-2.5 text-sm text-[#F3E9D8] placeholder-[#7C6D5D] focus:border-[#C9A55C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pc-date"
                      className="mb-1.5 block text-xs font-medium text-[#C8B8A2]"
                    >
                      তারিখ: (ঐচ্ছিক)
                    </label>
                    <input
                      id="pc-date"
                      type="text"
                      value={draftDate}
                      onChange={(e) => {
                        setDraftDate(e.target.value);
                        setDateText(e.target.value);
                      }}
                      placeholder="যেমন: ১৪ ফেব্রুয়ারি, ২০২৬"
                      className="w-full rounded-lg border border-[#C9A55C]/25 bg-[#0E0A08] px-3.5 py-2.5 text-sm text-[#F3E9D8] placeholder-[#7C6D5D] focus:border-[#C9A55C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-lg border border-[#C9A55C]/45 bg-[#7A1F2B] px-5 py-2.5 text-sm font-medium text-[#F3E9D8] transition-colors hover:bg-[#932736]"
                  >
                    লেখাটি ব্যবহার করুন
                  </button>
                  {appliedNotice && (
                    <span className="text-xs text-[#E3C27A]">✓ প্রিভিউ আপডেট হয়েছে</span>
                  )}
                </div>
              </form>
            )}

            {/* STEP 4: TEXT CUSTOMIZATION & VINTAGE EFFECTS */}
            {activeTab === 'style' && (
              <div className="mt-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-lg font-semibold text-[#F3E9D8]">
                    টাইপোগ্রাফি ও ভিন্টেজ ইফেক্ট
                  </h2>
                  <button
                    type="button"
                    onClick={handleResetTextStyle}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] px-3 py-1.5 text-xs text-[#C8B8A2] hover:border-[#C9A55C] hover:text-[#F3E9D8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Text Style</span>
                  </button>
                </div>

                {/* Font Family */}
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#C9A55C]">
                    Font Family
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {FONT_STYLES.map((font) => (
                      <button
                        key={font.key}
                        type="button"
                        onClick={() =>
                          setTypography((prev) => ({ ...prev, fontFamily: font.key }))
                        }
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          typography.fontFamily === font.key
                            ? 'border-[#C9A55C] bg-[#241A14] text-[#E3C27A]'
                            : 'border-[#C9A55C]/18 bg-[#0E0A08] text-[#C8B8A2] hover:border-[#C9A55C]/45'
                        }`}
                      >
                        <div className="font-medium">{font.label}</div>
                        <div className="text-[11px] opacity-75">{font.labelBn}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bold / Italic / Alignment / Text Position */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="mb-2 block text-xs font-medium text-[#C9A55C]">
                      Style &amp; Alignment
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setTypography((p) => ({ ...p, isBold: !p.isBold }))
                        }
                        aria-label="Bold"
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          typography.isBold
                            ? 'border-[#C9A55C] bg-[#7A1F2B] text-[#F3E9D8]'
                            : 'border-[#C9A55C]/20 bg-[#0E0A08] text-[#C8B8A2]'
                        }`}
                      >
                        <Bold className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTypography((p) => ({ ...p, isItalic: !p.isItalic }))
                        }
                        aria-label="Italic"
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                          typography.isItalic
                            ? 'border-[#C9A55C] bg-[#7A1F2B] text-[#F3E9D8]'
                            : 'border-[#C9A55C]/20 bg-[#0E0A08] text-[#C8B8A2]'
                        }`}
                      >
                        <Italic className="h-4 w-4" />
                      </button>

                      <span className="mx-1 h-5 w-px bg-[#C9A55C]/20" />

                      {(
                        [
                          { align: 'left', Icon: AlignLeft },
                          { align: 'center', Icon: AlignCenter },
                          { align: 'right', Icon: AlignRight },
                        ] as const
                      ).map(({ align, Icon }) => (
                        <button
                          key={align}
                          type="button"
                          onClick={() =>
                            setTypography((p) => ({ ...p, textAlign: align }))
                          }
                          aria-label={`Align ${align}`}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                            typography.textAlign === align
                              ? 'border-[#C9A55C] bg-[#7A1F2B] text-[#F3E9D8]'
                              : 'border-[#C9A55C]/20 bg-[#0E0A08] text-[#C8B8A2]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-medium text-[#C9A55C]">
                      Text Position
                    </span>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { pos: 'top', label: 'Top' },
                          { pos: 'center', label: 'Center' },
                          { pos: 'bottom', label: 'Bottom' },
                        ] as Array<{ pos: TextPositionOption; label: string }>
                      ).map((item) => (
                        <button
                          key={item.pos}
                          type="button"
                          onClick={() =>
                            setTypography((p) => ({ ...p, textPosition: item.pos }))
                          }
                          className={`flex-1 rounded-lg border py-2 text-xs font-medium ${
                            typography.textPosition === item.pos
                              ? 'border-[#C9A55C] bg-[#7A1F2B] text-[#F3E9D8]'
                              : 'border-[#C9A55C]/20 bg-[#0E0A08] text-[#C8B8A2]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sliders: Font Size, Letter Spacing, Line Height */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-[#C8B8A2]">
                      <span>Font Size</span>
                      <span className="tabular-nums">{typography.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={16}
                      max={36}
                      value={typography.fontSize}
                      onChange={(e) =>
                        setTypography((p) => ({
                          ...p,
                          fontSize: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#C9A55C]"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs text-[#C8B8A2]">
                      <span>Letter Spacing</span>
                      <span className="tabular-nums">{typography.letterSpacing.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={-0.02}
                      max={0.12}
                      step={0.01}
                      value={typography.letterSpacing}
                      onChange={(e) =>
                        setTypography((p) => ({
                          ...p,
                          letterSpacing: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#C9A55C]"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs text-[#C8B8A2]">
                      <span>Line Height</span>
                      <span className="tabular-nums">{typography.lineHeight.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={1.25}
                      max={2.2}
                      step={0.05}
                      value={typography.lineHeight}
                      onChange={(e) =>
                        setTypography((p) => ({
                          ...p,
                          lineHeight: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#C9A55C]"
                    />
                  </div>
                </div>

                {/* Text Color Swatches */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-[#C9A55C]">
                    Text Color
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {TEXT_COLOR_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.hex}
                        type="button"
                        title={swatch.name}
                        aria-label={swatch.name}
                        onClick={() =>
                          setTypography((p) => ({ ...p, textColor: swatch.hex }))
                        }
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          typography.textColor === swatch.hex
                            ? 'scale-110 border-[#C9A55C]'
                            : 'border-[#C9A55C]/25'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Border Style */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-[#C9A55C]">
                    Border Frame
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BORDER_OPTIONS.map((b) => (
                      <button
                        key={b.key}
                        type="button"
                        onClick={() => setBorderStyle(b.key)}
                        className={`rounded-lg border px-3 py-1.5 text-xs ${
                          borderStyle === b.key
                            ? 'border-[#C9A55C] bg-[#7A1F2B] text-[#F3E9D8]'
                            : 'border-[#C9A55C]/20 bg-[#0E0A08] text-[#C8B8A2]'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 10 Vintage Effects */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-[#C9A55C]">
                    Vintage Effects
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {VINTAGE_EFFECTS.map((fx) => (
                      <button
                        key={fx.key}
                        type="button"
                        onClick={() => setEffect(fx.key)}
                        className={`rounded-lg border px-2.5 py-2 text-center text-xs transition-colors ${
                          effect === fx.key
                            ? 'border-[#C9A55C] bg-[#241A14] text-[#E3C27A]'
                            : 'border-[#C9A55C]/18 bg-[#0E0A08] text-[#C8B8A2] hover:border-[#C9A55C]/45'
                        }`}
                      >
                        <div className="font-medium">{fx.label}</div>
                        <div className="text-[10px] opacity-75">{fx.labelBn}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Download Bar (<=15% viewport height) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#C9A55C]/30 bg-[#0B0806]/95 px-4 py-2.5 backdrop-blur-md sm:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExportFormat((f) => (f === 'png' ? 'jpg' : 'png'))}
            className="shrink-0 rounded-lg border border-[#C9A55C]/30 bg-[#1C1510] px-3 py-2.5 text-xs font-semibold uppercase text-[#E3C27A]"
          >
            {exportFormat}
          </button>
          <button
            type="button"
            onClick={() => setIsSponsorModalOpen(true)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#C9A55C]/50 bg-[#7A1F2B] px-4 py-2.5 text-xs font-semibold text-[#F3E9D8]"
          >
            <Download className="h-3.5 w-3.5 text-[#E3C27A]" />
            <span>⬇️ HD মেমোরি কার্ড ডাউনলোড করুন</span>
          </button>
        </div>
      </div>

      {/* Off-screen Dedicated Export Render Node (Exact WYSIWYG without UI chrome) */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: isPortraitRatio ? '540px' : '800px',
          pointerEvents: 'none',
        }}
      >
        <PostcardCanvas
          ref={exportCanvasRef}
          template={selectedTemplate}
          quoteText={quoteText}
          recipient={recipient}
          sender={sender}
          dateText={dateText}
          typography={typography}
          effect={effect}
          borderStyle={borderStyle}
          exportRatio={exportRatio}
        />
      </div>

      {/* 8-Second Sponsor Download Gate Modal */}
      <SponsorDownloadModal
        isOpen={isSponsorModalOpen}
        onClose={() => setIsSponsorModalOpen(false)}
        onConfirmDownload={handleConfirmDownload}
        cardTitle={`${selectedTemplate.titleBn} · ${exportFormat.toUpperCase()}`}
      />
    </div>
  );
};
