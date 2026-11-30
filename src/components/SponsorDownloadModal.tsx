import React, { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, Eye, Lock, X } from 'lucide-react';
import { SPONSOR_COUNTDOWN_SECONDS, SPONSOR_URL } from '../config/sponsor';

interface SponsorDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDownload: () => Promise<void>;
  cardTitle?: string;
}

type GateStage = 'idle' | 'counting' | 'ready';

export const SponsorDownloadModal: React.FC<SponsorDownloadModalProps> = ({
  isOpen,
  onClose,
  onConfirmDownload,
  cardTitle,
}) => {
  const [stage, setStage] = useState<GateStage>('idle');
  const [secondsLeft, setSecondsLeft] = useState<number>(SPONSOR_COUNTDOWN_SECONDS);
  const [popupBlocked, setPopupBlocked] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  // Reset modal state whenever opened or closed
  useEffect(() => {
    if (!isOpen) {
      setStage('idle');
      setSecondsLeft(SPONSOR_COUNTDOWN_SECONDS);
      setPopupBlocked(false);
      setIsDownloading(false);
      setDownloadError(null);
    }
  }, [isOpen]);

  // 8-second countdown timer
  useEffect(() => {
    if (!isOpen || stage !== 'counting') return;

    if (secondsLeft <= 0) {
      setStage('ready');
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [isOpen, stage, secondsLeft]);

  if (!isOpen) return null;

  const handleOpenSponsor = () => {
    setPopupBlocked(false);
    const opened = window.open(SPONSOR_URL, '_blank', 'noopener,noreferrer');
    if (!opened) {
      setPopupBlocked(true);
    }
    setSecondsLeft(SPONSOR_COUNTDOWN_SECONDS);
    setStage('counting');
  };

  const handleDownloadNow = async () => {
    if (stage !== 'ready' || isDownloading) return;
    setIsDownloading(true);
    setDownloadError(null);
    try {
      await onConfirmDownload();
      onClose();
    } catch {
      setDownloadError('ডাউনলোড তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      setIsDownloading(false);
    }
  };

  const formattedSeconds = String(Math.max(0, secondsLeft)).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsor-modal-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-[#C9A55C]/45 bg-[#140F0C] p-6 shadow-2xl sm:p-8">
        {/* Inner vintage hairline frame */}
        <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#C9A55C]/15" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A55C]/25 bg-[#1C1510] text-[#C8B8A2] transition-colors hover:border-[#C9A55C]/60 hover:text-[#F3E9D8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="text-xs tracking-[0.22em] text-[#C9A55C]">
            💌 POSTCARD READY
          </p>

          <h2
            id="sponsor-modal-title"
            className="mt-2 font-editorial text-2xl font-semibold text-[#F3E9D8]"
          >
            💌 আপনার Memory Card প্রস্তুত!
          </h2>

          {cardTitle && (
            <p className="mt-1 text-xs text-[#9A8A76]">{cardTitle}</p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-[#C8B8A2]">
            ডাউনলোড চালু করার আগে আমাদের Sponsor Page দেখুন। Sponsor Page খুলুন এবং ৮ সেকেন্ড অপেক্ষা করুন।
          </p>

          {/* Sponsor Action */}
          <div className="mt-5 w-full">
            <button
              type="button"
              onClick={handleOpenSponsor}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#C9A55C]/50 bg-[#7A1F2B] px-5 py-3 text-sm font-medium text-[#F3E9D8] transition-colors hover:bg-[#932736] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A55C]"
            >
              <Eye className="h-4 w-4" />
              <span>👁️ Sponsor দেখুন</span>
            </button>

            {popupBlocked && (
              <div className="mt-2.5 rounded-lg border border-[#C9A55C]/30 bg-[#1C1510] p-2.5 text-xs text-[#E3C27A]">
                আপনার ব্রাউজার পপ-আপ আটকে দিয়েছে।{' '}
                <a
                  href={SPONSOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline hover:text-[#F3E9D8]"
                >
                  এখানে ক্লিক করে Sponsor Page খুলুন
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>

          {/* Countdown Box */}
          <div className="mt-6 flex w-full flex-col items-center rounded-lg border border-[#C9A55C]/20 bg-[#0E0A08] px-4 py-5">
            {stage === 'ready' ? (
              <div className="flex items-center gap-2 text-base font-semibold tracking-wider text-[#E3C27A]">
                <Check className="h-5 w-5 text-[#6FCF97]" />
                <span>✓ DOWNLOAD READY</span>
              </div>
            ) : (
              <>
                <div className="font-editorial text-5xl font-bold tabular-nums tracking-wider text-[#E3C27A]">
                  {formattedSeconds}
                </div>
                <p className="mt-2 text-xs text-[#C8B8A2]">
                  {stage === 'counting'
                    ? 'Download প্রস্তুত হচ্ছে...'
                    : 'শুরু করতে উপরে Sponsor দেখুন বাটনে ক্লিক করুন'}
                </p>
              </>
            )}
          </div>

          {downloadError && (
            <p className="mt-3 text-xs text-[#F28B82]">{downloadError}</p>
          )}

          {/* Final Download Action */}
          <div className="mt-5 w-full">
            {stage === 'ready' ? (
              <button
                type="button"
                onClick={handleDownloadNow}
                disabled={isDownloading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E3C27A]/60 bg-[#C9A55C] px-5 py-3 text-sm font-semibold text-[#120D0A] transition-colors hover:bg-[#D8B66D] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Download className="h-4 w-4" />
                <span>{isDownloading ? 'ডাউনলোড হচ্ছে...' : '⬇️ DOWNLOAD NOW'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[#C9A55C]/15 bg-[#1C1510] px-5 py-3 text-sm font-medium text-[#8B7B68]"
              >
                <Lock className="h-4 w-4" />
                <span>🔒 Download Locked</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
