import React from 'react';
import { Heart } from 'lucide-react';
import { PostcardTemplate } from '../types';
import { PostcardCanvas } from './PostcardCanvas';

interface PostcardCardItemProps {
  template: PostcardTemplate;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onUseTemplate: (template: PostcardTemplate) => void;
}

export const PostcardCardItem: React.FC<PostcardCardItemProps> = ({
  template,
  isFavorite,
  onToggleFavorite,
  onUseTemplate,
}) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#C9A55C]/20 bg-[#140F0C] transition-colors hover:border-[#C9A55C]/45">
      {/* Vintage Postcard Preview */}
      <div className="relative p-3 pb-0">
        <PostcardCanvas
          template={template}
          quoteText={template.defaultQuote}
          typography={{
            fontFamily: template.style.fontFamily,
            fontSize: 18,
            isBold: false,
            isItalic: false,
            textAlign: 'center',
            letterSpacing: 0.01,
            lineHeight: 1.6,
            textColor: template.style.textColor || '#F3E9D8',
            textPosition: template.style.textPosition,
          }}
          effect="warm-vintage"
          compact
          showStamp={false}
        />
        <button
          type="button"
          onClick={() => onToggleFavorite(template.id)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-[#C9A55C]/30 bg-[#0E0A08]/80 text-[#F3E9D8] backdrop-blur-sm transition-colors hover:border-[#C9A55C]"
        >
          <Heart
            className={`h-4 w-4 ${
              isFavorite ? 'fill-[#B33946] text-[#B33946]' : 'text-[#E3C27A]'
            }`}
          />
        </button>
      </div>

      {/* Card Body: Clean Unboxed Metadata (Zero-Pill Discipline) */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#B8A995]">
            <span>{template.category}</span>
            <span aria-hidden="true">·</span>
            <span>{template.themeCategory}</span>
          </div>
          <h3 className="mt-1 font-editorial text-base font-semibold text-[#F3E9D8]">
            {template.titleBn}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9A8A76]">
            “{template.defaultQuote}”
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#C9A55C]/12">
          <button
            type="button"
            onClick={() => onUseTemplate(template)}
            className="w-full rounded-lg border border-[#C9A55C]/35 bg-[#7A1F2B] px-4 py-2 text-xs font-medium text-[#F3E9D8] transition-colors hover:bg-[#932736]"
          >
            ব্যবহার করুন
          </button>
        </div>
      </div>
    </article>
  );
};
