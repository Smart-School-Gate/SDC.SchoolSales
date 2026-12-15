import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';
import { LazyImage } from '../ui/LazyImage';

export interface SlideImageItem {
  url: string;
  title?: string;
  subtitle?: string;
  caption?: string;
}

export const getSlideImageCaption = (image: SlideImageItem, isAr: boolean) => {
  const title = image.title?.trim() || '';
  const subtitle = image.subtitle?.trim() || '';
  const caption = image.caption?.trim() || '';
  if (caption && caption !== title && caption !== subtitle) return caption;
  return isAr ? subtitle || title || caption : title || subtitle || caption;
};

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop';

interface SlideImageLightboxProps {
  images: SlideImageItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  altTitle?: string;
}

export const SlideImageLightbox: React.FC<SlideImageLightboxProps> = ({
  images,
  index,
  onClose,
  onIndexChange,
  altTitle
}) => {
  const [isScaleExpanded, setIsScaleExpanded] = useState(false);
  const image = index !== null ? images[index] : undefined;

  useEffect(() => {
    setIsScaleExpanded(false);
  }, [index]);

  useEffect(() => {
    if (index === null || !image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onIndexChange((index + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onIndexChange((index - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, images.length, index, onClose, onIndexChange]);

  if (index === null || !image) return null;

  return (
    <div
      dir="rtl"
      onClick={onClose}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-3 sm:p-6 select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-between"
      >
        <div className="w-full flex items-center justify-between text-white pb-3 px-1 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/90 px-2.5 py-0.5 rounded-full border border-cyan-800 shrink-0">
              {index + 1} / {images.length}
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-100 truncate">
              {getSlideImageCaption(image, true) || altTitle || 'عرض الصورة بكامل الحجم'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsScaleExpanded((prev) => !prev)}
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              title={isScaleExpanded ? 'إعادة الحجم الافتراضي' : 'تكبير إضافي'}
            >
              {isScaleExpanded ? <ZoomOut className="w-4 h-4 text-cyan-400" /> : <ZoomIn className="w-4 h-4" />}
            </button>
            <a
              href={image.url}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              title="فتح الصورة في علامة تبويب جديدة"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-rose-500/80 hover:bg-rose-600 text-white transition cursor-pointer"
              title="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative w-full flex items-center justify-center overflow-auto max-h-[72vh] my-3 rounded-2xl bg-black/60 border border-white/10 p-2">
          <LazyImage
            priority
            src={image.url}
            alt={image.title || 'Full resolution view'}
            className={`max-w-full max-h-[68vh] object-contain transition-transform duration-300 ${
              isScaleExpanded ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
            }`}
            onClick={() => setIsScaleExpanded((prev) => !prev)}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.src !== FALLBACK_IMG) target.src = FALLBACK_IMG;
            }}
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
                className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-cyan-600 text-white flex items-center justify-center border border-white/20 transition shadow-lg cursor-pointer"
                title="الصورة السابقة"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onIndexChange((index + 1) % images.length)}
                className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-cyan-600 text-white flex items-center justify-center border border-white/20 transition shadow-lg cursor-pointer"
                title="الصورة التالية"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {(image.title || image.subtitle || image.caption) && (
          <div className="bg-slate-900/90 border border-slate-700/80 px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold max-w-2xl text-center shadow-lg">
            <span className="font-bold text-white block">{getSlideImageCaption(image, true)}</span>
            {image.subtitle && image.subtitle !== getSlideImageCaption(image, true) && <span className="text-xs text-slate-300 block mt-0.5">{image.subtitle}</span>}
          </div>
        )}
      </div>
    </div>
  );
};
