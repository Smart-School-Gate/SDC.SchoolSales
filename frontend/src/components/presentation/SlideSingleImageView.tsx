import React from 'react';
import {
  Eye,
  LayoutGrid,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  ZoomIn
} from 'lucide-react';
import { SlideSocialFooter } from './SlideSocialFooter';
import { LazyImage } from '../ui/LazyImage';
import { LinkifiedText } from './LinkifiedText';

interface SlideSingleImageViewProps {
  titleEn?: string;
  titleAr?: string;
  subtitle?: string;
  subtitleAr?: string;
  subtitleEn?: string;
  badges?: string[];
  imageUrl?: string;
  imageAlt?: string;
  points?: string[];
  visionTitle?: string;
  visionDesc?: string;
  overviewTitle?: string;
  overviewDesc?: string;
  currentSlideNum?: number;
  totalSlides?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onToggleFullscreen?: () => void;
  onImageClick?: () => void;
  lang?: 'ar' | 'en';
  websiteUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  className?: string;
}

export const SlideSingleImageView: React.FC<SlideSingleImageViewProps> = ({
  titleEn = '',
  titleAr = '',
  subtitle,
  subtitleAr,
  subtitleEn,
  badges = [],
  imageUrl,
  imageAlt = 'Slide Hero Photo',
  points = [],
  visionTitle,
  visionDesc,
  overviewTitle,
  overviewDesc,
  currentSlideNum = 1,
  totalSlides = 12,
  onPrev,
  onNext,
  onToggleFullscreen,
  onImageClick,
  lang = 'ar',
  websiteUrl,
  twitterUrl,
  linkedinUrl,
  facebookUrl,
  instagramUrl,
  className = ''
}) => {
  const isAr = lang === 'ar';
  const effectiveTitle = isAr ? (titleAr || titleEn) : (titleEn || titleAr);
  const effectiveSubtitle = subtitle || (isAr ? (subtitleAr || subtitleEn) : (subtitleEn || subtitleAr));
  const effectiveVisionTitle = visionTitle?.trim() || '';
  const effectiveVisionDesc = visionDesc?.trim() || '';
  const effectiveOverviewTitle = overviewTitle?.trim() || '';
  const effectiveOverviewDesc = overviewDesc?.trim() || '';

  const hasBottomCards = Boolean(effectiveVisionTitle || effectiveVisionDesc || effectiveOverviewTitle || effectiveOverviewDesc);
  const visiblePoints = points.filter(point => point?.trim());
  const isDense = `${effectiveTitle} ${effectiveSubtitle} ${visiblePoints.join(' ')}`.length > 420 || visiblePoints.length > 5;
  const visibleBadges = badges.filter(badge => badge?.trim());
  const isLogoImage = /logo|smartdevco|\bedge\b/i.test(imageAlt);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`w-full max-w-[1360px] mx-auto bg-white rounded-[28px] sm:rounded-[36px] border border-slate-200/90 shadow-2xl shadow-cyan-950/5 p-5 sm:p-7 lg:p-9 flex flex-col justify-between transition-all duration-300 relative my-auto ${className}`}
    >
      
      {/* ---------------------------------------------------- */}
      {/* MAIN BODY: 2 Columns (Content on one side, Image on the other) */}
      {/* ---------------------------------------------------- */}
      <div className={`flex flex-col lg:flex-row gap-6 lg:gap-8 flex-1 min-h-0 items-stretch my-2 ${isDense ? 'lg:gap-10' : ''}`}>
        
        {/* COLUMN 1: Badges + Title + Content + 2 Summary Cards */}
        <div className="w-full lg:w-[52%] flex flex-col justify-between min-w-0 text-start space-y-4">
          <div className="space-y-3">
            {/* Badges Pill Tags */}
            {visibleBadges.length > 0 && <div className="flex items-center gap-1.5 flex-wrap">
              {visibleBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="text-[10px] sm:text-[11px] font-bold font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-[#E0F4F7] text-[#0891B2] border border-[#BCE7EF]"
                >
                  {badge}
                </span>
              ))}
            </div>}

            {/* Title strictly in selected language */}
            {effectiveTitle.trim() && <h1 className={`font-black text-slate-900 tracking-tight leading-snug whitespace-pre-wrap ${
              isAr ? 'text-2xl sm:text-3xl lg:text-[32px]' : 'font-serif text-2xl sm:text-3xl lg:text-[36px]'
            }`}>
              <LinkifiedText text={effectiveTitle} />
            </h1>}

            {/* Subtitle / Content with exact preserved line breaks and spacing */}
            {effectiveSubtitle && (
              <div className="text-xs sm:text-sm lg:text-[14px] text-slate-700 font-medium leading-relaxed whitespace-pre-wrap pe-2">
                <LinkifiedText text={effectiveSubtitle} />
              </div>
            )}

            {visiblePoints.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {visiblePoints.map((point, index) => {
                  const isSectionHeading = !/^\s*[-–—•·]\s*/.test(point);
                  const clean = point.replace(/^\s*[-–—•·]\s*/, '').trim();
                  return isSectionHeading
                    ? <li key={index} className="border-s-2 border-cyan-600 ps-3 pt-2 text-sm font-black leading-6 text-slate-900"><LinkifiedText text={clean} /></li>
                    : <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" /><span className="leading-snug"><LinkifiedText text={clean} /></span></li>;
                })}
              </ul>
            )}
          </div>

          {/* Bottom 2 Feature Summary Cards */}
          {hasBottomCards && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              {/* Card 1 */}
              {(effectiveVisionTitle || effectiveVisionDesc) && (
                <div className="flex items-start gap-3 p-2.5 rounded-xl transition bg-slate-50/70 border border-slate-100">
                  <div className="w-9 h-9 rounded-full bg-[#E0F4F7] text-[#0891B2] flex items-center justify-center shrink-0 shadow-2xs border border-[#BCE7EF]">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    {effectiveVisionTitle && (
                      <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight whitespace-pre-wrap">
                        <LinkifiedText text={effectiveVisionTitle} />
                      </h3>
                    )}
                    {effectiveVisionDesc && (
                      <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed whitespace-pre-wrap line-clamp-3">
                        <LinkifiedText text={effectiveVisionDesc} />
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Card 2 */}
              {(effectiveOverviewTitle || effectiveOverviewDesc) && (
                <div className="flex items-start gap-3 p-2.5 rounded-xl transition bg-slate-50/70 border border-slate-100">
                  <div className="w-9 h-9 rounded-full bg-[#E0F4F7] text-[#0891B2] flex items-center justify-center shrink-0 shadow-2xs border border-[#BCE7EF]">
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    {effectiveOverviewTitle && (
                      <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight whitespace-pre-wrap">
                        <LinkifiedText text={effectiveOverviewTitle} />
                      </h3>
                    )}
                    {effectiveOverviewDesc && (
                      <p className="text-[11px] sm:text-xs text-slate-600 font-medium leading-relaxed whitespace-pre-wrap line-clamp-3">
                        <LinkifiedText text={effectiveOverviewDesc} />
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* COLUMN 2: Middle Hero Image (جنب المحتوى) */}
        {imageUrl?.trim() && <div className="w-full lg:w-[48%] flex flex-col justify-center min-h-[240px] sm:min-h-[280px] lg:min-h-[420px] lg:pt-10">
          <div
            data-slide-image
            onClick={onImageClick}
            className={`relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 group bg-slate-100 flex items-center justify-center min-h-[240px] ${isDense ? 'lg:min-h-[560px]' : 'lg:min-h-[380px]'} ${onImageClick ? 'cursor-zoom-in' : ''}`}
            title={onImageClick ? 'انقر لتكبير الصورة' : undefined}
          >
            <LazyImage
              priority
              src={imageUrl}
              alt={imageAlt}
              className={`w-full h-full ${isLogoImage ? 'object-contain p-6 sm:p-10' : 'object-cover transition-transform duration-700 group-hover:scale-[1.02]'}`}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const container = target.closest('[data-slide-image]') as HTMLElement | null;
                if (container) container.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
            {onImageClick && (
              <div className="absolute top-2.5 end-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>تكبير</span>
              </div>
            )}
          </div>
        </div>}

      </div>

      {/* FOOTER: Website Link & Social Media Icons */}
      <SlideSocialFooter
        websiteUrl={websiteUrl}
        twitterUrl={twitterUrl}
        linkedinUrl={linkedinUrl}
        facebookUrl={facebookUrl}
        instagramUrl={instagramUrl}
        dir="ltr"
      />

      {/* ---------------------------------------------------- */}
      {/* 4. BOTTOM FLOATING BAR: Slide Counter + Fullscreen   */}
      {/* ---------------------------------------------------- */}
      <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between" dir="ltr">
        <div className="w-8 hidden sm:block" />

        {/* Centered Pill */}
        <div className="mx-auto bg-slate-100/90 border border-slate-200/90 rounded-full px-3 py-1 flex items-center gap-2.5 shadow-2xs">
          <button
            onClick={onPrev}
            disabled={!onPrev || currentSlideNum <= 1}
            className="p-1 text-slate-500 hover:text-slate-900 transition disabled:opacity-30 cursor-pointer"
            title="Previous"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-bold text-slate-700 font-mono whitespace-nowrap">
            Slide {currentSlideNum} of {totalSlides}
          </span>
          <button
            onClick={onNext}
            disabled={!onNext || currentSlideNum >= totalSlides}
            className="p-1 text-slate-500 hover:text-slate-900 transition disabled:opacity-30 cursor-pointer"
            title="Next"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Corner Buttons */}
        <div className="flex items-center gap-1 text-slate-400">
          {onToggleFullscreen && (
            <button
              onClick={onToggleFullscreen}
              className="p-1.5 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition cursor-pointer"
              title="Fullscreen"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
