import React from 'react';
import {
  Building2,
  Laptop,
  Activity,
  ZoomIn
} from 'lucide-react';
import { SlideImageItem } from './SlideMultiImagesView';
import { SlideSocialFooter } from './SlideSocialFooter';
import { LazyImage } from '../ui/LazyImage';
import { LinkifiedText } from './LinkifiedText';

interface SlideFourImagesViewProps {
  titleAr?: string;
  titleEn?: string;
  subtitle?: string;
  subtitleAr?: string;
  subtitleEn?: string;
  badges?: Array<{ label: string; colorClass: string }>;
  images?: SlideImageItem[];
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

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`w-full max-w-[1360px] mx-auto bg-white rounded-[28px] sm:rounded-[36px] border border-slate-200/90 shadow-2xl shadow-cyan-950/5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${className}`}
    >
      
      {/* ---------------------------------------------------- */}
      {/* MAIN BODY: 2 Columns (Content on one side, Images on the other) */}
      {/* ---------------------------------------------------- */}
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 flex-1 min-h-0 items-stretch my-2">
        
        {/* COLUMN 1: Title + Badges + Full Formatted Content */}
        <div className="w-full lg:w-[48%] flex flex-col justify-start min-w-0 text-start space-y-3">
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
          {effectiveSubtitle && (
            <div className="text-xs sm:text-sm lg:text-[14px] text-slate-700 font-medium leading-relaxed whitespace-pre-wrap pe-2">
              <LinkifiedText text={effectiveSubtitle} />
            </div>
          )}

          {visiblePoints.length > 0 && (
            <ul className="space-y-1.5">
              {visiblePoints.map((point, index) => {
                const isSectionHeading = !/^\s*[-–—•·]\s*/.test(point);
                const clean = point.replace(/^\s*[-–—•·]\s*/, '').trim();
                return isSectionHeading
                  ? <li key={index} className="border-s-2 border-cyan-600 ps-3 pt-2 text-sm font-black leading-6 text-slate-900"><LinkifiedText text={clean} /></li>
                  : <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" /><span className="leading-snug"><LinkifiedText text={clean} /></span></li>;
              })}
            </ul>
          )}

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

        {/* COLUMN 2: 2x2 Grid of Images (جنب الكلام) */}
        {effectiveImages.length > 0 && <div className="w-full lg:w-[52%] flex flex-col justify-center min-h-0 lg:pt-10">
          <div className={`grid gap-2.5 sm:gap-3.5 w-full min-h-[280px] ${isDense ? 'lg:min-h-[560px]' : 'lg:min-h-[420px]'} ${effectiveImages.length === 1 ? 'grid-cols-1 grid-rows-1' : effectiveImages.length === 2 ? 'grid-cols-2 grid-rows-1' : 'grid-cols-2 grid-rows-2'}`}>
            {effectiveImages.map((img, idx) => {
              const caption = isAr ? (img.subtitle || img.title) : (img.title || img.subtitle);

              return (
                <div
                  key={idx}
                  onClick={() => onImageClick && onImageClick(idx)}
                  className={`relative rounded-xl sm:rounded-2xl overflow-hidden min-h-0 bg-slate-100 border border-slate-200/80 shadow-2xs group ${effectiveImages.length === 1 ? 'aspect-[16/10]' : idx === 0 && effectiveImages.length === 3 ? 'row-span-2' : ''} ${onImageClick ? 'cursor-zoom-in' : 'cursor-pointer'}`}
                >
                  <LazyImage
                    priority
                    src={img.url}
                    alt={caption || `Campus Photo ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => { (e.currentTarget.parentElement as HTMLElement | null)?.remove(); }}
                  />

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Center Bottom Frosted Pill Overlay Badge in selected language */}
                  {caption && (
                    <div className="absolute bottom-2 inset-x-1.5 flex justify-center pointer-events-none z-10">
                      <div className="bg-black/60 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-white/20 shadow-md truncate max-w-[92%] text-center">
                        <LinkifiedText text={caption} />
                      </div>
                    </div>
                  )}

                  {/* Hover Zoom Icon */}
                  <div className="absolute top-2 end-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-xs text-white p-1 rounded-lg text-xs shadow-md">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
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
