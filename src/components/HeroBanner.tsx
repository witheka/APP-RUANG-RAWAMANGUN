import React from 'react';
import { HeroBooksIllustration, HeroGroupIllustration, HeroHomeIllustration } from './Illustrations';

interface HeroBannerProps {
  variant: 'home' | 'materi' | 'grup';
  title: string;
  description: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  variant,
  title,
  description,
  ctaLabel,
  onCtaClick,
}) => {
  if (variant === 'materi') {
    return (
      <section className="relative overflow-hidden rounded-[26px] bg-[#173F20] text-[#FFFDF5] p-5 soft-card-shadow">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#477A35]/45"
        />
        <div
          aria-hidden="true"
          className="absolute right-8 -bottom-12 w-32 h-32 rounded-full bg-[#A8B98A]/25"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/3 top-3 w-3 h-3 rounded-full bg-[#F5E99A]/60"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h2 className="text-[20px] font-extrabold leading-tight text-[#FFFDF5] text-balance">
              {title}
            </h2>
            <p className="text-[13px] text-[#E6EED6] mt-2 leading-relaxed">{description}</p>
          </div>
          <HeroBooksIllustration className="w-28 h-24 shrink-0" />
        </div>
      </section>
    );
  }

  if (variant === 'grup') {
    return (
      <section className="relative overflow-hidden rounded-[26px] bg-[#E5ECD4] border border-[#477A35]/15 p-5 soft-card-shadow">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-[#F5E99A]/65"
        />
        <div
          aria-hidden="true"
          className="absolute -left-6 -bottom-10 w-36 h-36 rounded-full bg-[#A8B98A]/45"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h2 className="text-[19px] font-extrabold leading-tight text-[#173F20] text-balance">
              {title}
            </h2>
            <p className="text-[13px] text-[#263326]/85 mt-1.5 leading-relaxed">{description}</p>
          </div>
          <HeroGroupIllustration className="w-28 h-24 shrink-0" />
        </div>

        {ctaLabel && onCtaClick && (
          <div className="relative z-10 mt-4">
            <button
              type="button"
              onClick={onCtaClick}
              className="w-full min-h-[46px] px-5 rounded-2xl bg-[#173F20] hover:bg-[#22552E] text-[#FFFDF5] font-bold text-[14px] flex items-center justify-center gap-2 transition-colors active:scale-[0.99]"
            >
              <span>{ctaLabel}</span>
            </button>
          </div>
        )}
      </section>
    );
  }

  // Default: 'home' (PJ Mata Kuliah & Syllabus Sync)
  return (
    <section className="relative overflow-hidden rounded-[26px] bg-[#DCE6CA] border border-[#477A35]/15 p-5 soft-card-shadow">
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-10 w-44 h-44 rounded-full bg-[#F5E99A]/70"
      />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-12 w-40 h-40 rounded-full bg-[#A8B98A]/45"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h1 className="text-[20px] font-extrabold leading-tight text-[#173F20] text-balance">
            {title}
          </h1>
          <p className="text-[13px] text-[#263326]/85 mt-1.5 leading-relaxed">{description}</p>
        </div>
        <HeroHomeIllustration className="w-28 h-26 shrink-0" />
      </div>
    </section>
  );
};
