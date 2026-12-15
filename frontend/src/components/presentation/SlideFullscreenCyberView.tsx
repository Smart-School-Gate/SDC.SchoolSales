import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Minimize2,
  Sparkles,
  Globe
} from 'lucide-react';
import { SlideImageItem } from './SlideMultiImagesView';
import { LazyImage } from '../ui/LazyImage';
import { LinkifiedText } from './LinkifiedText';
import { SlidePointContent, SlideRichContent } from './SlideRichContent';
import { SlideBrandLogo } from './SlideBrandLogo';
import { getSlideImageCaption } from './SlideImageLightbox';

interface SlideFullscreenCyberViewProps {
  tag?: string;
  titleAr?: string;
  titleEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  pointsAr?: string[];
  pointsEn?: string[];
  visionTitle?: string;
  visionDesc?: string;
  overviewTitle?: string;
  overviewDesc?: string;
  images?: SlideImageItem[];
  imagesAboveContent?: boolean;
  brandLogoUrl?: string;
  currentSlideNum?: number;
  totalSlides?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onExitFullscreen: () => void;
  lang?: 'ar' | 'en';
  onToggleLang?: () => void;
  onImageClick?: (index: number) => void;
  className?: string;
}

export const SlideFullscreenCyberView: React.FC<SlideFullscreenCyberViewProps> = ({
  tag = '',
  titleAr = '',
  titleEn = '',
  descriptionAr = '',
  descriptionEn = '',
  pointsAr = [],
  pointsEn = [],
  visionTitle,
  visionDesc,
  overviewTitle,
  overviewDesc,
  images,
  imagesAboveContent = false,
  brandLogoUrl,
  currentSlideNum = 1,
  totalSlides = 12,
  onPrev,
  onNext,
  onExitFullscreen,
  lang = 'ar',
  onToggleLang,
  onImageClick,
  className = ''
}) => {
  const isAr = lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';

  const effectiveTitle = isAr ? (titleAr || titleEn) : (titleEn || titleAr);
  const effectiveDesc = isAr ? (descriptionAr || descriptionEn) : (descriptionEn || descriptionAr);
  const effectivePoints = (isAr
    ? (pointsAr && pointsAr.length > 0 ? pointsAr : pointsEn)
    : (pointsEn && pointsEn.length > 0 ? pointsEn : pointsAr))?.filter(point => point?.trim()) || [];
  const summaryCards = [
    { title: visionTitle?.trim() || '', desc: visionDesc?.trim() || '' },
    { title: overviewTitle?.trim() || '', desc: overviewDesc?.trim() || '' }
  ].filter((card) => card.title || card.desc);

  const effectiveImages = (images || []).filter(image => image.url?.trim()).slice(0, 4);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const activeImage = effectiveImages[activeImageIndex] || effectiveImages[0];
  const visibleDesc = effectiveDesc?.trim() || '';
  const slideNumStr = String(currentSlideNum).padStart(2, '0');
  const totalSlidesStr = String(totalSlides).padStart(2, '0');

  useEffect(() => setActiveImageIndex(0), [effectiveImages[0]?.url]);
  useEffect(() => {
    if (!imagesAboveContent || effectiveImages.length < 2) return;
    const timer = window.setInterval(() => setActiveImageIndex(index => (index + 1) % effectiveImages.length), 5000);
    return () => window.clearInterval(timer);
  }, [imagesAboveContent, effectiveImages.length]);

  return (
    <div
      dir={dir}
      className={`relative w-full min-h-full bg-[#040C1A] text-white flex flex-col justify-start p-6 pb-10 sm:p-10 sm:pb-12 lg:p-14 lg:pb-16 overflow-visible font-sans ${className}`}
    >
      <SlideBrandLogo logoUrl={brandLogoUrl} isAr={isAr} isDark />
      
      {/* ----------------------------------------------------------------- */}
      {/* AMBIENT CYBER LIGHT EFFECTS & GRID PATTERNS                       */}
      {/* ----------------------------------------------------------------- */}
      {/* Top right cyan radial bloom */}
      <div className="absolute -top-32 -end-32 w-[550px] h-[550px] rounded-full bg-cyan-500/15 blur-[120px] pointer-events-none" />
      {/* Bottom left blue radial bloom */}
      <div className="absolute -bottom-32 -start-32 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[120px] pointer-events-none" />
      
      {/* Subtle tech dots background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(6, 182, 212, 0.4) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      />

      {imagesAboveContent && activeImage && <div className="relative z-10 mx-auto mb-7 h-[min(34vh,300px)] min-h-[190px] w-full max-w-7xl overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-900 shadow-xl sm:rounded-3xl">
        <button type="button" onClick={() => onImageClick?.(activeImageIndex)} className={`absolute inset-0 h-full w-full ${onImageClick ? 'cursor-zoom-in' : ''}`} aria-label={isAr ? 'تكبير الصورة الحالية' : 'Zoom current image'}>
          <LazyImage key={activeImage.url} priority src={activeImage.url} alt={activeImage.title || activeImage.subtitle || effectiveTitle} className="h-full w-full object-cover" onError={event => { (event.currentTarget.parentElement as HTMLElement | null)?.remove(); }} />
        </button>
        {effectiveImages.length > 1 && <>
          <button type="button" onClick={() => setActiveImageIndex(index => (index - 1 + effectiveImages.length) % effectiveImages.length)} className="absolute start-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/70 text-white backdrop-blur" aria-label={isAr ? 'الصورة السابقة' : 'Previous image'}>{isAr ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}</button>
          <button type="button" onClick={() => setActiveImageIndex(index => (index + 1) % effectiveImages.length)} className="absolute end-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/70 text-white backdrop-blur" aria-label={isAr ? 'الصورة التالية' : 'Next image'}>{isAr ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}</button>
          <span className="absolute end-3 top-3 z-10 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-black text-white">{String(activeImageIndex + 1).padStart(2, '0')} / {String(effectiveImages.length).padStart(2, '0')}</span>
        </>}
      </div>}

      {/* ----------------------------------------------------------------- */}
      {/* MAIN CONTENT STAGE (Split 2 Columns: Story & Visuals)             */}
      {/* ----------------------------------------------------------------- */}
      <div className={`relative z-10 flex-none w-full max-w-7xl mx-auto grid grid-cols-1 gap-8 lg:gap-12 items-start ${imagesAboveContent ? '' : 'lg:grid-cols-12'}`}>
        
        {/* STORY COLUMN: Typography & Content Card (5 cols) */}
        <div className={`flex flex-col justify-center space-y-5 text-start ${imagesAboveContent ? 'w-full' : 'lg:col-span-5'}`}>
          
          {/* Glowing Pill Tag */}
          {tag.trim() && <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{tag}</span>
            </span>
            <div className="flex gap-1 opacity-60">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/30" />
            </div>
          </div>}

          {/* Title in selected language ONLY */}
          {effectiveTitle.trim() && <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-200 tracking-tight leading-tight whitespace-pre-wrap drop-shadow-[0_0_25px_rgba(6,182,212,0.35)]">
              {effectiveTitle}
            </h1>
          </div>}

          {/* Content Card strictly in selected language */}
          {(visibleDesc || effectivePoints.length > 0 || summaryCards.length > 0) && <div className="relative rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-cyan-500/30 p-5 sm:p-6 shadow-[0_0_30px_rgba(6,182,212,0.12)]">
            <div className={`absolute top-0 ${isAr ? 'end-4' : 'start-4'} -translate-y-1/2 flex gap-1`}>
              <span className="w-8 h-1 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            </div>
            
            <div className="space-y-3">
              {/* Main Content / Objective */}
              {visibleDesc && <SlideRichContent text={visibleDesc} dir={dir} className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium" />}

              {/* Bullet Key Points list */}
              {effectivePoints.length > 0 && <div className="border-t border-cyan-500/20 pt-2.5"><SlidePointContent points={effectivePoints} dark dir={dir} /></div>}

              {summaryCards.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {summaryCards.map((card, index) => (
                    <div key={index} className="rounded-xl border border-cyan-500/25 bg-slate-950/50 p-3">
                      {card.title && <h3 className="text-xs sm:text-sm font-black text-cyan-200 whitespace-pre-wrap"><LinkifiedText text={card.title} /></h3>}
                      {card.desc && <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed whitespace-pre-wrap"><LinkifiedText text={card.desc} /></p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>}

        </div>

        {/* VISUALS COLUMN: Single Hero or 2x2 Grid (7 cols) */}
        {!imagesAboveContent && effectiveImages.length > 0 && <div className="lg:col-span-7 w-full flex flex-col gap-3 pt-8 sm:pt-12 lg:pt-16">
          <div className="flex w-full flex-col gap-3 sm:gap-4">
              {effectiveImages.map((img, idx) => {
                const label = getSlideImageCaption(img, isAr);
                return (
                  <button type="button"
                    key={idx}
                    onClick={() => onImageClick?.(idx)}
                    className={`relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-cyan-500/20 shadow-[0_0_20px_rgba(0,0,0,0.5)] group bg-transparent text-start ${onImageClick ? 'cursor-zoom-in' : ''}`}
                  >
                    <LazyImage
                      priority
                      src={img.url}
                      alt={label || `Visual ${idx + 1}`}
                      className="block w-full h-auto object-contain"
                      onError={(e) => { (e.currentTarget.parentElement as HTMLElement | null)?.remove(); }}
                    />
                    
                    {/* Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Bottom frosted pill caption */}
                    {label && (
                      <div className="absolute bottom-2.5 inset-x-2 flex justify-center pointer-events-none z-10">
                        <div className="bg-black/65 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full border border-white/20 shadow-md truncate max-w-[90%] text-center">
                          <LinkifiedText text={label} />
                        </div>
                      </div>
                    )}

                    {/* Cyber corner accents */}
                    <div className="absolute inset-0 border border-cyan-400/0 group-hover:border-cyan-400/40 rounded-2xl sm:rounded-3xl transition-all duration-300 pointer-events-none shadow-[inset_0_0_15px_rgba(6,182,212,0.2)]" />
                  </button>
                );
              })}
          </div>
        </div>}

      </div>

      {/* ----------------------------------------------------------------- */}
      {/* BOTTOM FLOATING CONTROL BAR (Glass Pill Dock)                     */}
      {/* ----------------------------------------------------------------- */}
      <div className="sticky bottom-0 z-20 mt-8 pt-4 flex items-center justify-center" dir="ltr">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-cyan-500/40 rounded-full px-4 sm:px-5 py-2 flex items-center gap-3 sm:gap-4 shadow-[0_0_25px_rgba(6,182,212,0.25)] text-slate-200">
          
          {/* Previous Arrow */}
          <button
            onClick={onPrev}
            disabled={!onPrev || currentSlideNum <= 1}
            className="p-1 sm:p-1.5 text-cyan-300 hover:text-white hover:bg-cyan-500/20 rounded-full transition disabled:opacity-20 cursor-pointer"
            title="Previous"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Slide Numbers: 01 / 12 */}
          <div className="font-mono text-xs sm:text-sm font-bold text-cyan-300 tracking-widest px-1 sm:px-2">
            <span>{slideNumStr}</span>
            <span className="text-slate-500 mx-1.5">/</span>
            <span className="text-slate-400">{totalSlidesStr}</span>
          </div>

          {/* Next Arrow */}
          <button
            onClick={onNext}
            disabled={!onNext || currentSlideNum >= totalSlides}
            className="p-1 sm:p-1.5 text-cyan-300 hover:text-white hover:bg-cyan-500/20 rounded-full transition disabled:opacity-20 cursor-pointer"
            title="Next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Vertical Separator */}
          <div className="w-px h-5 bg-cyan-500/30 mx-1" />

          {/* Language Switcher Button in Fullscreen */}
          {onToggleLang && (
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-300 text-xs font-bold transition cursor-pointer"
              title="Toggle Language (عربي / English)"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>
          )}

          {/* Exit Fullscreen Button */}
          <button
            onClick={onExitFullscreen}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-xs font-bold transition cursor-pointer"
            title="Exit Fullscreen"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit Fullscreen</span>
          </button>

        </div>
      </div>

    </div>
  );
};
