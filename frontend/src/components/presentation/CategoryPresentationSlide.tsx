import React from 'react';
import { SlideCategory } from '../../types';
import { SlideImageItem } from './SlideMultiImagesView';
import { SlideSocialFooter } from './SlideSocialFooter';
import { LinkifiedText } from './LinkifiedText';
import { getSlideCategoryLabel } from './slideCategories';
import { parseSlideContentBlocks, SlideRichContent } from './SlideRichContent';

interface CategoryPresentationSlideProps {
  category: SlideCategory;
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

const cleanPoint = (point: string) => point.replace(/^\s*[-–—•·\d+.]+\s*/, '').trim();

export const CategoryPresentationSlide: React.FC<CategoryPresentationSlideProps> = (props) => {
  const {
    category, title, description, points, images, summaryCards, lang, slideNumber, totalSlides,
    onImageClick, websiteUrl, twitterUrl, linkedinUrl, facebookUrl, instagramUrl
  } = props;
  const isAr = lang === 'ar';
  const theme = styleByCategory[category] || styleByCategory.ExecutiveOverview!;
  const label = getSlideCategoryLabel(category, lang);
  const visiblePoints = points.filter(point => point?.trim());
  const pointBlocks = parseSlideContentBlocks(visiblePoints);
  const visibleImages = images.filter(image => image.url?.trim()).slice(0, 4);
  const cards = summaryCards.filter(card => card.title.trim() || card.description.trim());
  const dense = `${title} ${description} ${visiblePoints.join(' ')}`.length > 460 || visiblePoints.length > 6;
  const dark = theme.background.includes('text-white');
  const headingStyle = ['CoverIntroduction', 'TechnologyCapabilities', 'StrategicPartnershipVision', 'EnterpriseDigitalTransformation', 'WhySmartDevCo', 'ClosingContactInformation'].includes(category);
  const titleParts = title.trim().split(/\s+[—–]\s+|\r?\n/, 2);
  const cleanHeading = (value: string) => value.replace(/^\s*#{1,6}\s*/, '').trim();
  const primaryTitle = cleanHeading(titleParts[0] || '');
  const secondaryTitle = cleanHeading(titleParts[1] || '');

  return <article dir={isAr ? 'rtl' : 'ltr'} className={`relative isolate mx-auto flex min-h-[min(78vh,900px)] w-full max-w-[1500px] flex-col overflow-hidden ${theme.background}`}>
    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.pattern} via-transparent to-transparent`} />
    <main className="relative grid flex-1 items-stretch gap-8 px-6 py-7 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
      <section className={`min-w-0 lg:col-span-6 ${visibleImages.length ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-span-10 lg:col-start-2'} ${category === 'ClosingContactInformation' ? 'self-center text-center' : ''}`}>
        <div className={`mb-4 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.16em] ${theme.accent}`}>
          <span className="h-px w-8 bg-current" />
          <span>{label || theme.label}</span>
          <span className="opacity-55">{String(slideNumber).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}</span>
        </div>
        {primaryTitle && <h1 className={`${headingStyle ? 'text-4xl sm:text-5xl xl:text-6xl' : 'text-3xl sm:text-4xl xl:text-5xl'} font-black leading-[1.15] tracking-tight`}><LinkifiedText text={primaryTitle} /></h1>}
        {secondaryTitle && <h2 className={`mt-3 text-lg font-bold leading-snug sm:text-xl xl:text-2xl ${dark ? 'text-slate-200' : 'text-slate-600'}`}><LinkifiedText text={secondaryTitle} /></h2>}
        {description.trim() && <SlideRichContent text={description} className={`mt-5 ${dense ? 'max-w-none' : 'max-w-3xl'} text-sm leading-7 sm:text-base sm:leading-8 ${dark ? 'text-slate-200' : 'text-slate-600'}`} dir={isAr ? 'rtl' : 'ltr'} />}

        {visiblePoints.length > 0 && <div className={`mt-7 ${category === 'PotentialSolutionAreas' || category === 'TargetMarketsCustomers' || category === 'EducationRootacaSms' || category === 'EducationRootacaAcademy' ? 'grid gap-3 sm:grid-cols-2' : 'space-y-2'}`}>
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
            : block.lines.filter(point => point.trim()).map((point, index) => {
            const isHeading = !/^\s*[-–—•·]\s*/.test(point);
            const text = cleanPoint(point);
            const numbered = ['CoverIntroduction', 'ExecutiveOverview', 'StrategicPartnershipVision', 'PartnershipBusinessModel', 'ProposedNextSteps'].includes(category);
            return isHeading
              ? <h2 key={`${blockIndex}-${index}-${point}`} className={`border-s-2 ps-3 pt-2 text-sm font-black leading-6 ${dark ? 'border-cyan-300 text-white' : 'border-cyan-700 text-slate-900'}`}><LinkifiedText text={text} /></h2>
              : <div key={`${blockIndex}-${index}-${point}`} className={`flex min-w-0 items-start gap-3 ${['PotentialSolutionAreas', 'TargetMarketsCustomers', 'EducationRootacaSms', 'EducationRootacaAcademy'].includes(category) ? `rounded-xl border p-3 ${dark ? 'border-white/15 bg-white/[0.06]' : 'border-slate-200 bg-white/80'}` : 'py-1.5'}`}>
                  {numbered ? <span className={`grid size-7 shrink-0 place-items-center rounded-full border text-[10px] font-black ${dark ? 'border-cyan-300/50 text-cyan-200' : 'border-cyan-700/30 text-cyan-800'}`}>{String(index + 1).padStart(2, '0')}</span> : <span className={`mt-2 size-2 shrink-0 rounded-full ${dark ? 'bg-cyan-300' : 'bg-cyan-700'}`} />}
                  <span className={`text-sm leading-6 ${dark ? 'text-slate-200' : 'text-slate-700'}`}><LinkifiedText text={text} /></span>
                </div>;
          }))}
        </div>}

        {cards.length > 0 && <div className={`mt-7 grid gap-3 ${cards.length > 1 ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
          {cards.map((card, index) => <section key={index} className={`min-w-0 border-t-2 p-4 ${dark ? 'border-cyan-300/60 bg-white/[0.05]' : 'border-current/30 bg-white/75'} ${category === 'PartnershipBusinessModel' ? 'rounded-xl border border-amber-900/15 shadow-sm' : ''}`}>
            {card.title.trim() && <h2 className={`font-black ${theme.accent}`}><LinkifiedText text={card.title} /></h2>}
            {card.description.trim() && <p className={`mt-2 text-sm leading-6 ${dark ? 'text-slate-300' : 'text-slate-600'}`}><LinkifiedText text={card.description} /></p>}
          </section>)}
        </div>}
      </section>

      {visibleImages.length > 0 && <section aria-label={isAr ? 'صور الشريحة' : 'Slide images'} className={`min-w-0 pt-8 sm:pt-12 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pt-0 ${dense ? 'lg:min-h-[620px]' : 'lg:min-h-[480px]'}`}>
        <div className={`grid h-full min-h-[40vh] ${dense ? 'lg:min-h-[68vh]' : 'lg:min-h-[52vh]'} gap-3 sm:gap-4 grid-cols-1 ${visibleImages.length === 2 ? 'grid-rows-2' : visibleImages.length === 3 ? 'grid-rows-3' : visibleImages.length === 4 ? 'grid-rows-4' : ''}`}>
          {visibleImages.map((image, index) => {
            const caption = isAr ? image.subtitle || image.title || image.caption : image.title || image.subtitle || image.caption;
            const isLogo = /logo|smartdevco|\bedge\b/i.test(`${image.title || ''} ${image.subtitle || ''} ${image.caption || ''}`);
            return <button key={`${image.url}-${index}`} type="button" onClick={() => onImageClick?.(images.indexOf(image))} className={`group relative min-h-[160px] overflow-hidden rounded-2xl border text-start shadow-lg ${visibleImages.length === 1 || visibleImages.length === 2 ? 'min-h-[42vh]' : ''} ${dark ? 'border-white/15 bg-slate-950' : 'border-slate-200 bg-white'}`}>
              <img src={image.url} alt={caption || title} loading={index === 0 ? 'eager' : 'lazy'} onError={event => { (event.currentTarget.parentElement as HTMLElement | null)?.remove(); }} className={`absolute inset-0 h-full w-full ${isLogo ? 'object-contain p-6 sm:p-10' : 'object-cover transition-transform duration-500 group-hover:scale-[1.025]'}`} />
              {caption?.trim() && <span className="absolute inset-x-2 bottom-2 rounded-lg bg-slate-950/70 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm"><LinkifiedText text={caption} /></span>}
              {visibleImages.length > 1 && <span className="absolute end-3 top-3 grid size-7 place-items-center rounded-full bg-slate-950/70 text-[10px] font-black text-white">{String(index + 1).padStart(2, '0')}</span>}
            </button>;
          })}
        </div>
      </section>}
    </main>
    <div className={`relative mx-6 border-t sm:mx-10 lg:mx-14 ${dark ? 'border-white/15' : 'border-slate-200'}`} />
    <div className="relative px-6 py-4 sm:px-10 lg:px-14"><SlideSocialFooter websiteUrl={websiteUrl} twitterUrl={twitterUrl} linkedinUrl={linkedinUrl} facebookUrl={facebookUrl} instagramUrl={instagramUrl} className={dark ? 'border-white/10 text-slate-300' : ''} dir={isAr ? 'rtl' : 'ltr'} /></div>
  </article>;
};
