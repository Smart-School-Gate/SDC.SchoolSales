import React, { useEffect, useState } from 'react';
import {
  Building2,
  Laptop,
  Activity,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { SlideImageItem } from './SlideMultiImagesView';
import { getSlideImageCaption } from './SlideImageLightbox';
import { SlideSocialFooter } from './SlideSocialFooter';
import { SlideBrandLogo } from './SlideBrandLogo';
import { LazyImage } from '../ui/LazyImage';
import { LinkifiedText } from './LinkifiedText';
import { SlidePointContent, SlideRichContent } from './SlideRichContent';

interface SlideFourImagesViewProps {
  titleAr?: string;
  titleEn?: string;
  subtitle?: string;
  subtitleAr?: string;
  subtitleEn?: string;
  badges?: Array<{ label: string; colorClass: string }>;
  images?: SlideImageItem[];
  imagesAboveContent?: boolean;
  brandLogoUrl?: string;
  points?: string[];
  visionTitle?: string;
  visionDesc?: string;
  overviewTitle?: string;
  overviewDesc?: string;
  chips?: Array<{
    titleEn: string;
    titleAr: string;
    icon: any;
    bgColor: string;
    textColor: string;
  }>;
  onImageClick?: (index: number) => void;
  lang?: 'ar' | 'en';
  websiteUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  className?: string;
}

const DEFAULT_CAMPUS_IMAGES: SlideImageItem[] = [
  {
    url: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop',
    title: 'Campus Aerial View',
    subtitle: 'لقطة جوية'
  },
  {
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop',
    title: 'Modern Classroom',
    subtitle: 'الفصول الحديثة'
  },
  {
    url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop',
    title: 'Digital Library',
    subtitle: 'المكتبة الرقمية'
  },
  {
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
    title: 'Sports Complex',
    subtitle: 'المجمع الرياضي'
  }
];

const DEFAULT_BADGES_AR = [
  { label: 'التعليم الذكي', colorClass: 'bg-[#F3E8FF] text-[#7E22CE] border-[#E9D5FF]' },
  { label: 'المدرسة المتصلة', colorClass: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]' },
  { label: 'نظرة عامة', colorClass: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]' }
];

const DEFAULT_BADGES_EN = [
  { label: 'EDUCATION', colorClass: 'bg-[#F3E8FF] text-[#7E22CE] border-[#E9D5FF]' },
  { label: 'CAMPUS', colorClass: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]' },
  { label: 'Overview', colorClass: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]' }
];

const DEFAULT_CHIPS = [
  {
    titleEn: 'Inspiring Spaces',
    titleAr: 'مساحات ملهمة',
    icon: Building2,
    bgColor: 'bg-sky-100',
    textColor: 'text-sky-700'
  },
  {
    titleEn: 'Smart Learning',
    titleAr: 'تعلم ذكي',
    icon: Laptop,
    bgColor: 'bg-cyan-100',
    textColor: 'text-cyan-700'
  },
  {
    titleEn: 'Active Lifestyle',
    titleAr: 'نمط حياة نشط',
    icon: Activity,
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-700'
  }
];

export const SlideFourImagesView: React.FC<SlideFourImagesViewProps> = ({
  titleAr = '',
  titleEn = '',
  subtitle,
  subtitleAr,
  subtitleEn,
  badges,
  images = [],
  imagesAboveContent = false,
  brandLogoUrl,
  points = [],
  visionTitle,
  visionDesc,
  overviewTitle,
  overviewDesc,
  chips = [],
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
  const effectiveBadges = (badges || []).filter(badge => badge.label?.trim());
  const effectiveVisionTitle = visionTitle?.trim() || '';
  const effectiveVisionDesc = visionDesc?.trim() || '';
  const effectiveOverviewTitle = overviewTitle?.trim() || '';
  const effectiveOverviewDesc = overviewDesc?.trim() || '';
  const hasSummaryCards = Boolean(effectiveVisionTitle || effectiveVisionDesc || effectiveOverviewTitle || effectiveOverviewDesc);
  const effectiveImages = (images || []).filter(image => image.url?.trim()).slice(0, 4);
  const visiblePoints = points.filter(point => point?.trim());
  const visibleChips = (chips || []).filter(chip => chip.titleAr?.trim() || chip.titleEn?.trim());
  const isDense = `${effectiveTitle} ${effectiveSubtitle} ${visiblePoints.join(' ')}`.length > 420 || visiblePoints.length > 5;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const activeImage = effectiveImages[activeImageIndex] || effectiveImages[0];
  const activeCaption = activeImage && getSlideImageCaption(activeImage, isAr);
  const pointHeadingCount = visiblePoints.filter(point => point.trim() && !/^\s*[-–—•·]\s+/.test(point)).length;
  const useGroupedPoints = visiblePoints.length >= 8;

  useEffect(() => setActiveImageIndex(0), [effectiveTitle, effectiveImages[0]?.url]);

  useEffect(() => {
    if (effectiveImages.length < 2 || isCarouselPaused) return;
    const timer = window.setInterval(() => setActiveImageIndex(index => (index + 1) % effectiveImages.length), 5000);
    return () => window.clearInterval(timer);
  }, [effectiveImages.length, isCarouselPaused]);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`w-full max-w-[1360px] mx-auto bg-white rounded-[28px] sm:rounded-[36px] border border-slate-200/90 shadow-2xl shadow-cyan-950/5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${className}`}
    >
      <SlideBrandLogo logoUrl={brandLogoUrl} isAr={isAr} />
      
      {/* Multiple images stay together in a compact carousel above the slide content. */}
      {imagesAboveContent && activeImage && <div
        className="group relative mb-6 h-[min(38vh,360px)] min-h-[210px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md sm:mb-8 sm:rounded-3xl"
        onMouseEnter={() => setIsCarouselPaused(true)}
        onMouseLeave={() => setIsCarouselPaused(false)}
      >
        <button type="button" onClick={() => onImageClick?.(effectiveImages.indexOf(activeImage))} className="absolute inset-0 h-full w-full cursor-zoom-in" aria-label={isAr ? 'تكبير الصورة الحالية' : 'Zoom current image'}>
          <LazyImage key={activeImage.url} priority src={activeImage.url} alt={activeCaption || effectiveTitle} className="h-full w-full object-cover transition-opacity duration-500" onError={event => { (event.currentTarget.parentElement as HTMLElement | null)?.remove(); }} />
        </button>
        {effectiveImages.length > 1 && <>
          <button type="button" onClick={() => setActiveImageIndex(index => (index - 1 + effectiveImages.length) % effectiveImages.length)} className="absolute start-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/70 text-white shadow-lg backdrop-blur transition hover:bg-slate-950 sm:start-5 sm:size-11" aria-label={isAr ? 'الصورة السابقة' : 'Previous image'}>{isAr ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}</button>
          <button type="button" onClick={() => setActiveImageIndex(index => (index + 1) % effectiveImages.length)} className="absolute end-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/70 text-white shadow-lg backdrop-blur transition hover:bg-slate-950 sm:end-5 sm:size-11" aria-label={isAr ? 'الصورة التالية' : 'Next image'}>{isAr ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}</button>
          <span className="absolute end-3 top-3 z-10 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-black text-white backdrop-blur sm:end-5 sm:top-5">{String(activeImageIndex + 1).padStart(2, '0')} / {String(effectiveImages.length).padStart(2, '0')}</span>
        </>}
        {activeCaption?.trim() && <span className="absolute inset-x-14 bottom-3 z-10 rounded-xl bg-slate-950/75 px-4 py-2 text-center text-xs font-bold text-white backdrop-blur-sm sm:bottom-4 sm:text-sm"><LinkifiedText text={activeCaption} /></span>}
      </div>}

      {/* Title and content span the full width under the carousel. */}
      <div className={`flex min-h-0 flex-1 items-stretch gap-5 sm:gap-7 ${imagesAboveContent ? 'flex-col' : 'flex-col lg:flex-row lg:gap-8'}`}>
        <div className={`flex min-w-0 flex-col justify-start space-y-3 text-start ${imagesAboveContent ? 'w-full' : 'w-full lg:w-[48%]'}`}>
          {/* Badges Pill Tags */}
          {effectiveBadges.length > 0 && <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {effectiveBadges.map((b, idx) => (
              <span
                key={idx}
                className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full border shadow-2xs ${b.colorClass}`}
              >
                {b.label}
              </span>
            ))}
          </div>}

          {/* Slide Title */}
          {effectiveTitle.trim() && <h1 className={`font-black text-slate-900 tracking-tight leading-snug whitespace-pre-wrap ${
            isAr ? 'text-2xl sm:text-3xl lg:text-[32px]' : 'text-xl sm:text-2xl uppercase tracking-wider'
          }`}>
            <LinkifiedText text={effectiveTitle} />
          </h1>}

          {/* Slide Content with exact line breaks, empty lines, and spacing */}
          {effectiveSubtitle && <SlideRichContent text={effectiveSubtitle} dir={isAr ? 'rtl' : 'ltr'} className="text-xs sm:text-sm lg:text-[14px] text-slate-700 font-medium leading-relaxed pe-2" />}

          {visiblePoints.length > 0 && <SlidePointContent points={visiblePoints} grouped={useGroupedPoints} dir={isAr ? 'rtl' : 'ltr'} />}

          {hasSummaryCards && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {(effectiveVisionTitle || effectiveVisionDesc) && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
                  {effectiveVisionTitle && (
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 whitespace-pre-wrap">{effectiveVisionTitle}</h3>
                  )}
                  {effectiveVisionDesc && (
                    <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-wrap">{effectiveVisionDesc}</p>
                  )}
                </div>
              )}
              {(effectiveOverviewTitle || effectiveOverviewDesc) && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
                  {effectiveOverviewTitle && (
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 whitespace-pre-wrap">{effectiveOverviewTitle}</h3>
                  )}
                  {effectiveOverviewDesc && (
                    <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-relaxed whitespace-pre-wrap">{effectiveOverviewDesc}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {!imagesAboveContent && effectiveImages.length > 0 && <div className="flex w-full self-start flex-col justify-start lg:w-[52%]">
          <div className="flex w-full flex-col gap-2.5 sm:gap-3.5">
            {effectiveImages.map((img, idx) => {
              const caption = getSlideImageCaption(img, isAr);
              return <button key={`${img.url}-${idx}`} type="button" onClick={() => onImageClick?.(idx)} className="group relative w-full overflow-hidden rounded-xl border border-slate-200/80 bg-transparent text-start shadow-sm sm:rounded-2xl">
                <LazyImage priority={idx === 0} src={img.url} alt={caption || `Slide photo ${idx + 1}`} className="block h-auto w-full object-contain" onError={event => { (event.currentTarget.parentElement as HTMLElement | null)?.remove(); }} />
                {caption?.trim() && <span className="absolute inset-x-2 bottom-2 rounded-lg bg-slate-950/70 px-3 py-1.5 text-center text-xs font-bold text-white backdrop-blur-sm"><LinkifiedText text={caption} /></span>}
              </button>;
            })}
          </div>
        </div>}

      </div>

      {/* ---------------------------------------------------- */}
      {/* 3. BOTTOM SECTION: 3 Highlight Chips in Language     */}
      {/* ---------------------------------------------------- */}
      {visibleChips.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 pt-2 border-t border-slate-100/90 mt-2">
          {visibleChips.map((chip, idx) => {
            const Icon = chip.icon || Building2;
            const chipLabel = isAr
              ? (chip.titleAr || chip.titleEn)
              : (chip.titleEn || chip.titleAr);

            return (
              <div
                key={idx}
                className="bg-white/90 rounded-2xl border border-slate-200/80 shadow-2xs p-3 sm:p-3.5 flex items-center gap-3 transition hover:shadow-xs hover:border-cyan-300"
              >
                <div className={`w-9 h-9 rounded-xl ${chip.bgColor || 'bg-cyan-100'} ${chip.textColor || 'text-cyan-800'} flex items-center justify-center shrink-0 shadow-2xs`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-sm font-black text-slate-800 truncate">
                  <LinkifiedText text={chipLabel} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 4. FOOTER: Website & Social Media Icons Links         */}
      {/* ---------------------------------------------------- */}
      <SlideSocialFooter
        websiteUrl={websiteUrl}
        twitterUrl={twitterUrl}
        linkedinUrl={linkedinUrl}
        facebookUrl={facebookUrl}
        instagramUrl={instagramUrl}
        dir="ltr"
      />

    </div>
  );
};
