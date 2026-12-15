import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SlideCategory } from '../../types';
import { SlideImageItem } from './SlideMultiImagesView';
import { getSlideImageCaption } from './SlideImageLightbox';
import { SlideSocialFooter } from './SlideSocialFooter';
import { SlideBrandLogo } from './SlideBrandLogo';
import { LinkifiedText } from './LinkifiedText';
import { getSlideCategoryLabel } from './slideCategories';
import { parseSlideContentBlocks, SlideRichContent } from './SlideRichContent';

interface CategoryPresentationSlideProps {
  category: SlideCategory;
  coverBackground?: boolean;
  imagesAboveContent?: boolean;
  brandLogoUrl?: string;
  title: string;
  description: string;
  points: string[];
  images: SlideImageItem[];
  summaryCards: Array<{ title: string; description: string }>;
  lang: 'ar' | 'en';
  slideNumber: number;
  totalSlides: number;
  onImageClick?: (index: number) => void;
  websiteUrl?: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
}

const styleByCategory: Partial<Record<SlideCategory, { background: string; accent: string; label: string; pattern: string }>> = {
  CoverIntroduction: { background: 'bg-[#071a33] text-white', accent: 'text-cyan-300', label: 'COVER', pattern: 'from-cyan-500/15' },
  ExecutiveOverview: { background: 'bg-white text-slate-900', accent: 'text-blue-700', label: 'OVERVIEW', pattern: 'from-blue-100/70' },
  CompanyProfile: { background: 'bg-[#f3faf9] text-slate-900', accent: 'text-teal-800', label: 'PROFILE', pattern: 'from-teal-100/70' },
  TechnologyCapabilities: { background: 'bg-[#06152b] text-white', accent: 'text-cyan-300', label: 'TECHNOLOGY', pattern: 'from-blue-500/20' },
  StrategicPartnershipVision: { background: 'bg-[#0b2440] text-white', accent: 'text-sky-300', label: 'PARTNERSHIP', pattern: 'from-sky-500/20' },
  PotentialSolutionAreas: { background: 'bg-[#f7fafc] text-slate-900', accent: 'text-cyan-800', label: 'SOLUTIONS', pattern: 'from-cyan-100/70' },
  EducationRootacaSms: { background: 'bg-[#f4f8ff] text-slate-900', accent: 'text-blue-800', label: 'ROOTACA SMS', pattern: 'from-blue-100/80' },
  EducationRootacaAcademy: { background: 'bg-[#f8f6ff] text-slate-900', accent: 'text-violet-800', label: 'ROOTACA ACADEMY', pattern: 'from-violet-100/80' },
  HealthcareManagement: { background: 'bg-[#f1fbfa] text-slate-900', accent: 'text-teal-800', label: 'HEALTHCARE', pattern: 'from-teal-100/80' },
  SmartAgriculture: { background: 'bg-[#f4f8ee] text-slate-900', accent: 'text-emerald-800', label: 'SMARTAGRI', pattern: 'from-emerald-100/80' },
  EnterpriseDigitalTransformation: { background: 'bg-[#101d32] text-white', accent: 'text-indigo-300', label: 'ENTERPRISE', pattern: 'from-indigo-500/20' },
  PartnershipBusinessModel: { background: 'bg-[#fffaf0] text-slate-900', accent: 'text-amber-800', label: 'BUSINESS MODEL', pattern: 'from-amber-100/80' },
  TargetMarketsCustomers: { background: 'bg-[#f5f6ff] text-slate-900', accent: 'text-indigo-800', label: 'TARGET MARKETS', pattern: 'from-indigo-100/80' },
  WhySmartDevCo: { background: 'bg-[#071a33] text-white', accent: 'text-cyan-300', label: 'WHY SMARTDEVCO', pattern: 'from-cyan-500/15' },
  ProposedNextSteps: { background: 'bg-[#f7fafc] text-slate-900', accent: 'text-blue-800', label: 'NEXT STEPS', pattern: 'from-blue-100/70' },
  ClosingContactInformation: { background: 'bg-[#091b31] text-white', accent: 'text-cyan-300', label: 'CONTACT', pattern: 'from-cyan-500/20' }
};

const cleanPoint = (point: string) => point.replace(/^\s*#{1,6}\s*/, '').replace(/^\s*[-–—•·\d+.]+\s*/, '').trim();
const isPointBullet = (line: string) => /^\s*[-–—•·]\s+/.test(line);

const groupPointLines = (lines: string[]) => {
  const groups: Array<{ heading: string; items: string[] }> = [];
  const visibleLines = lines.filter(line => line.trim());
  if (visibleLines.every(isPointBullet)) {
    const midpoint = Math.ceil(visibleLines.length / 2);
    return [
      { heading: '', items: visibleLines.slice(0, midpoint).map(cleanPoint) },
      ...(midpoint < visibleLines.length ? [{ heading: '', items: visibleLines.slice(midpoint).map(cleanPoint) }] : [])
    ];
  }
  visibleLines.forEach(line => {
    if (!isPointBullet(line) || !groups.length) groups.push({ heading: cleanPoint(line), items: [] });
    else groups[groups.length - 1].items.push(cleanPoint(line));
  });
  return groups;
};

export const CategoryPresentationSlide: React.FC<CategoryPresentationSlideProps> = (props) => {
  const {
    category, coverBackground = false, imagesAboveContent = false, brandLogoUrl, title, description, points, images, summaryCards, lang, slideNumber, totalSlides,
    onImageClick, websiteUrl, twitterUrl, linkedinUrl, facebookUrl, instagramUrl
  } = props;
  const isAr = lang === 'ar';
  const theme = styleByCategory[category] || styleByCategory.ExecutiveOverview!;
  const label = getSlideCategoryLabel(category, lang);
  const visiblePoints = points.filter(point => point?.trim());
  const pointBlocks = parseSlideContentBlocks(visiblePoints);
  const visibleImages = images.filter(image => image.url?.trim()).slice(0, 4);
  const useImageCover = category === 'CoverIntroduction' && coverBackground && Boolean(visibleImages[0]?.url);
  const groupedPointLayout = !useImageCover && visiblePoints.length >= 8;
  const placeImagesAboveContent = visibleImages.length > 0 && imagesAboveContent && !useImageCover;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const cards = summaryCards.filter(card => card.title.trim() || card.description.trim());
  const dense = `${title} ${description} ${visiblePoints.join(' ')}`.length > 460 || visiblePoints.length > 6;
  const dark = theme.background.includes('text-white');
  const metaBadgeStyle = dark
    ? 'border-white/15 bg-slate-950/65 text-slate-100 shadow-lg'
    : 'border-slate-200 bg-white/90 text-slate-700 shadow-sm';
  const headingStyle = ['CoverIntroduction', 'TechnologyCapabilities', 'StrategicPartnershipVision', 'EnterpriseDigitalTransformation', 'WhySmartDevCo', 'ClosingContactInformation'].includes(category);
  const titleParts = title.trim().split(/\s+[—–]\s+|\r?\n/, 2);
  const cleanHeading = (value: string) => value.replace(/^\s*#{1,6}\s*/, '').trim();
  const primaryTitle = cleanHeading(titleParts[0] || '');
  const secondaryTitle = cleanHeading(titleParts[1] || '');
  const titleSize = useImageCover ? 'text-5xl sm:text-6xl xl:text-7xl' : headingStyle ? 'text-4xl sm:text-5xl xl:text-6xl' : 'text-3xl sm:text-4xl xl:text-5xl';
  const descriptionStyle = useImageCover
    ? 'text-lg leading-9 font-medium text-white sm:text-xl sm:leading-10'
    : `${placeImagesAboveContent ? 'mt-7 max-w-none text-base sm:text-lg' : `mt-5 ${dense ? 'max-w-none' : 'max-w-3xl'} text-sm sm:text-base`} leading-8 sm:leading-9 ${dark ? 'text-slate-200' : 'text-slate-600'}`;
  const activeImage = visibleImages[activeImageIndex] || visibleImages[0];
  const activeCaption = activeImage && getSlideImageCaption(activeImage, isAr);
  const activeImageIsLogo = /logo|smartdevco|\bedge\b/i.test(`${activeImage?.title || ''} ${activeImage?.subtitle || ''} ${activeImage?.caption || ''}`);
  const contentPosition = useImageCover
    ? 'lg:col-span-1 lg:col-start-1'
    : placeImagesAboveContent
      ? 'col-span-1 col-start-1 row-start-2 lg:col-span-1 lg:col-start-1 lg:row-start-2'
      : `lg:col-span-6 ${visibleImages.length ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-span-10 lg:col-start-2'}`;
  const imagePosition = placeImagesAboveContent
    ? 'col-span-1 col-start-1 row-start-1 lg:col-span-1 lg:col-start-1 lg:row-start-1'
    : `lg:col-span-6 lg:col-start-7 lg:row-start-1 ${dense ? 'lg:min-h-[620px]' : 'lg:min-h-[480px]'}`;

  useEffect(() => {
    setActiveImageIndex(0);
  }, [title, visibleImages[0]?.url]);

  useEffect(() => {
    if (useImageCover || !placeImagesAboveContent || visibleImages.length < 2 || isCarouselPaused) return;
    const timer = window.setInterval(() => {
      setActiveImageIndex(index => (index + 1) % visibleImages.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isCarouselPaused, useImageCover, placeImagesAboveContent, visibleImages.length]);

  return <article dir={isAr ? 'rtl' : 'ltr'} className={`relative isolate mx-auto flex min-h-[min(78vh,900px)] w-full max-w-[1500px] flex-col overflow-hidden ${theme.background}`}>
    <SlideBrandLogo logoUrl={brandLogoUrl} isAr={isAr} isDark={dark} className="px-6 sm:px-10 lg:px-14" />
    {useImageCover && <>
      <img src={visibleImages[0].url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#071a33]/95 via-[#071a33]/75 to-[#071a33]/45" />
    </>}
    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.pattern} via-transparent to-transparent`} />
    <div className={`absolute right-5 top-4 z-20 flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.12em] ${metaBadgeStyle} ${theme.accent}`}>
      <span className="h-px w-6 bg-current" />
      <span>{label || theme.label}</span>
      <span className="opacity-60">{String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}</span>
    </div>
    <main className={`relative grid flex-1 items-stretch gap-8 px-6 pb-7 ${brandLogoUrl ? 'pt-4' : 'pt-16'} sm:px-10 lg:gap-12 lg:px-14 ${useImageCover ? 'lg:grid-cols-1 lg:items-center' : placeImagesAboveContent ? 'grid-cols-1 lg:grid-cols-1' : 'lg:grid-cols-12'}`}>
      <section className={`min-w-0 ${useImageCover ? 'mx-auto flex min-h-[min(70vh,780px)] w-full max-w-6xl flex-col justify-center text-center lg:col-span-1 lg:col-start-1' : contentPosition} ${category === 'ClosingContactInformation' ? 'self-center text-center' : ''}`}>
        {primaryTitle && <h1 className={`${titleSize} ${useImageCover ? 'text-start' : ''} font-black leading-[1.12] tracking-tight drop-shadow-lg`}><LinkifiedText text={primaryTitle} /></h1>}
        {secondaryTitle && <h2 className={`mt-4 ${useImageCover ? 'text-start text-2xl sm:text-3xl' : 'text-lg sm:text-xl xl:text-2xl'} font-bold leading-snug ${dark ? 'text-slate-200' : 'text-slate-600'}`}><LinkifiedText text={secondaryTitle} /></h2>}
        {useImageCover && (description.trim() || cards.length > 0) && <div className={`mx-auto mt-8 grid w-full max-w-6xl items-stretch gap-4 ${description.trim() && cards.length ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
          {description.trim() && <div className={`rounded-3xl border border-white/15 bg-slate-950/50 px-5 py-5 text-start shadow-2xl backdrop-blur-md sm:px-7 sm:py-7 ${cards.length ? 'lg:col-span-7' : ''}`}>
            <SlideRichContent text={description} className={descriptionStyle} dir={isAr ? 'rtl' : 'ltr'} />
          </div>}
          {cards.length > 0 && <div className={`flex flex-col gap-4 ${description.trim() ? 'lg:col-span-5' : ''}`}>
            {cards.map((card, index) => <section key={index} className="flex flex-1 flex-col justify-center rounded-3xl border border-white/15 bg-slate-950/55 p-6 text-start shadow-xl backdrop-blur-md sm:p-7">
              {card.title.trim() && <h2 className={`text-xl font-black sm:text-2xl ${theme.accent}`}><LinkifiedText text={card.title} /></h2>}
              {card.description.trim() && <p className="mt-3 text-base leading-8 text-slate-100 sm:text-lg"><LinkifiedText text={card.description} /></p>}
            </section>)}
          </div>}
        </div>}
        {!useImageCover && description.trim() && <SlideRichContent text={description} className={descriptionStyle} dir={isAr ? 'rtl' : 'ltr'} />}

        {visiblePoints.length > 0 && <div className={`mt-8 ${useImageCover ? 'mx-auto max-w-5xl space-y-2.5 text-start' : groupedPointLayout ? 'grid items-start gap-4 sm:grid-cols-2' : placeImagesAboveContent || category === 'PotentialSolutionAreas' || category === 'TargetMarketsCustomers' || category === 'EducationRootacaSms' || category === 'EducationRootacaAcademy' ? 'grid gap-3 sm:grid-cols-2' : 'space-y-2'}`}>
          {pointBlocks.map((block, blockIndex) => block.type === 'table'
            ? <div key={`point-table-${blockIndex}`} className="col-span-full min-w-0 rounded-xl bg-white p-2 shadow-sm sm:p-3">
                <SlideRichContent
                  dir={isAr ? 'rtl' : 'ltr'}
                  text={[
                    `| ${block.headers.join(' | ')} |`,
                    `| ${block.headers.map(() => '---').join(' | ')} |`,
                    ...block.rows.map(row => `| ${row.join(' | ')} |`)
                  ].join('\n')}
                />
              </div>
            : groupedPointLayout
              ? groupPointLines(block.lines).map((group, groupIndex) => <section key={`point-group-${blockIndex}-${groupIndex}`} className={`min-w-0 break-inside-avoid rounded-2xl border p-4 shadow-sm sm:p-5 ${dark ? 'border-white/10 bg-white/[0.055]' : 'border-slate-200/90 bg-white/75'}`}>
                  {group.heading && <h2 className={`border-s-2 ps-3 text-base font-black leading-7 sm:text-lg ${dark ? 'border-cyan-300 text-white' : 'border-cyan-700 text-slate-900'}`}><LinkifiedText text={group.heading} /></h2>}
                  {group.items.length > 0 && <ul className="mt-3 space-y-2.5">
                    {group.items.map((item, itemIndex) => <li key={`${itemIndex}-${item}`} className={`flex min-w-0 items-start gap-2.5 text-sm leading-6 sm:text-base sm:leading-7 ${dark ? 'text-slate-200' : 'text-slate-700'}`}>
                      <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dark ? 'bg-cyan-300' : 'bg-cyan-600'}`} />
                      <span className="min-w-0"><LinkifiedText text={item} /></span>
                    </li>)}
                  </ul>}
                </section>)
              : block.lines.filter(point => point.trim()).map((point, index) => {
            const isHeading = !/^\s*[-–—•·]\s*/.test(point);
            const text = cleanPoint(point);
            const numbered = ['CoverIntroduction', 'ExecutiveOverview', 'StrategicPartnershipVision', 'PartnershipBusinessModel', 'ProposedNextSteps'].includes(category);
            return isHeading
              ? <h2 key={`${blockIndex}-${index}-${point}`} className={`border-s-2 ps-3 pt-2 text-sm font-black leading-6 ${useImageCover ? 'rounded-xl border border-white/15 bg-white/[0.09] px-4 py-3 text-base text-white sm:text-lg' : dark ? 'border-cyan-300 text-white' : 'border-cyan-700 text-slate-900'}`}><LinkifiedText text={text} /></h2>
              : <div key={`${blockIndex}-${index}-${point}`} className={`flex min-w-0 items-start gap-3 ${useImageCover ? 'rounded-xl border border-white/10 bg-slate-950/30 px-4 py-3' : ['PotentialSolutionAreas', 'TargetMarketsCustomers', 'EducationRootacaSms', 'EducationRootacaAcademy'].includes(category) ? `rounded-xl border p-3 ${dark ? 'border-white/15 bg-white/[0.06]' : 'border-slate-200 bg-white/80'}` : 'py-1.5'}`}>
                  {numbered ? <span className={`grid size-7 shrink-0 place-items-center rounded-full border text-[10px] font-black ${dark ? 'border-cyan-300/50 text-cyan-200' : 'border-cyan-700/30 text-cyan-800'}`}>{String(index + 1).padStart(2, '0')}</span> : <span className={`mt-2 size-2 shrink-0 rounded-full ${dark ? 'bg-cyan-300' : 'bg-cyan-700'}`} />}
                  <span className={`${useImageCover ? 'text-lg leading-8 text-slate-100' : 'text-sm leading-6'} ${dark ? 'text-slate-200' : 'text-slate-700'}`}><LinkifiedText text={text} /></span>
                </div>;
          }))}
        </div>}

        {!useImageCover && cards.length > 0 && <div className={`mt-8 grid gap-4 ${cards.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          {cards.map((card, index) => <section key={index} className={`min-w-0 border-t-2 p-4 ${useImageCover ? 'rounded-2xl border border-white/15 bg-slate-950/40 p-5 shadow-lg backdrop-blur-sm' : dark ? 'border-cyan-300/60 bg-white/[0.05]' : 'border-current/30 bg-white/75'} ${category === 'PartnershipBusinessModel' ? 'rounded-xl border border-amber-900/15 shadow-sm' : ''}`}>
            {card.title.trim() && <h2 className={`font-black ${useImageCover ? 'text-lg sm:text-xl' : ''} ${theme.accent}`}><LinkifiedText text={card.title} /></h2>}
            {card.description.trim() && <p className={`mt-2 ${useImageCover ? 'text-base leading-8 text-slate-100 sm:text-lg' : 'text-sm leading-6'} ${dark ? 'text-slate-300' : 'text-slate-600'}`}><LinkifiedText text={card.description} /></p>}
          </section>)}
        </div>}
      </section>

      {visibleImages.length > 0 && !useImageCover && <section aria-label={isAr ? 'صور الشريحة' : 'Slide images'} className={`min-w-0 self-start pt-8 sm:pt-12 lg:pt-0 ${imagePosition}`}>
        {!placeImagesAboveContent ? <div className="flex w-full flex-col gap-3 sm:gap-4">
          {visibleImages.map((image, index) => {
            const caption = getSlideImageCaption(image, isAr);
            const isLogo = /logo|smartdevco|\bedge\b/i.test(`${image.title || ''} ${image.subtitle || ''} ${image.caption || ''}`);
            return <button key={`${image.url}-${index}`} type="button" onClick={() => onImageClick?.(images.indexOf(image))} className={`group relative w-full overflow-hidden rounded-2xl border bg-transparent text-start shadow-lg ${dark ? 'border-white/15' : 'border-slate-200'}`}>
              <img src={image.url} alt={caption || title} loading={index === 0 ? 'eager' : 'lazy'} onError={event => { (event.currentTarget.parentElement as HTMLElement | null)?.remove(); }} className={`block h-auto w-full ${isLogo ? 'object-contain p-6 sm:p-10' : 'object-contain'}`} />
              {caption?.trim() && <span className="absolute inset-x-2 bottom-2 rounded-lg bg-slate-950/70 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm"><LinkifiedText text={caption} /></span>}
            </button>;
          })}
        </div> : <div
          className={`group relative h-[min(42vh,420px)] min-h-[220px] overflow-hidden rounded-3xl border shadow-lg ${dark ? 'border-white/15 bg-slate-950' : 'border-slate-200 bg-white'}`}
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
        >
          <button type="button" onClick={() => onImageClick?.(images.indexOf(activeImage))} className="absolute inset-0 h-full w-full cursor-zoom-in" aria-label={isAr ? 'تكبير الصورة الحالية' : 'Zoom current image'}>
            <img
              key={activeImage.url}
              src={activeImage.url}
              alt={activeCaption || title}
              onError={event => { (event.currentTarget.parentElement as HTMLElement | null)?.remove(); }}
              className={`h-full w-full transition-opacity duration-500 ${activeImageIsLogo ? 'object-contain p-8' : 'object-cover'}`}
            />
          </button>

          {visibleImages.length > 1 && <>
            <button
              type="button"
              onClick={() => setActiveImageIndex(index => (index - 1 + visibleImages.length) % visibleImages.length)}
              className="absolute start-4 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/70 text-white shadow-lg backdrop-blur transition hover:bg-slate-950"
              aria-label={isAr ? 'الصورة السابقة' : 'Previous image'}
            >
              {isAr ? <ChevronRight className="size-5" /> : <ChevronLeft className="size-5" />}
            </button>
            <button
              type="button"
              onClick={() => setActiveImageIndex(index => (index + 1) % visibleImages.length)}
              className="absolute end-4 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-slate-950/70 text-white shadow-lg backdrop-blur transition hover:bg-slate-950"
              aria-label={isAr ? 'الصورة التالية' : 'Next image'}
            >
              {isAr ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
            </button>
            <span className="absolute end-4 top-4 z-10 rounded-full bg-slate-950/70 px-3 py-1.5 text-xs font-black text-white backdrop-blur">
              {String(activeImageIndex + 1).padStart(2, '0')} / {String(visibleImages.length).padStart(2, '0')}
            </span>
          </>}

          {activeCaption?.trim() && <span className="absolute inset-x-16 bottom-3 z-10 rounded-xl bg-slate-950/75 px-4 py-2 text-center text-sm font-bold text-white backdrop-blur-sm"><LinkifiedText text={activeCaption} /></span>}
        </div>}
      </section>}
    </main>
    <div className={`relative mx-6 border-t sm:mx-10 lg:mx-14 ${dark ? 'border-white/15' : 'border-slate-200'}`} />
    <div className="relative px-6 py-4 sm:px-10 lg:px-14"><SlideSocialFooter websiteUrl={websiteUrl} twitterUrl={twitterUrl} linkedinUrl={linkedinUrl} facebookUrl={facebookUrl} instagramUrl={instagramUrl} className={dark ? 'border-white/10 text-slate-300' : ''} dir={isAr ? 'rtl' : 'ltr'} /></div>
  </article>;
};
