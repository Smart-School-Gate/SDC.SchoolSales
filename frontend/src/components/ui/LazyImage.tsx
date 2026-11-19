import { useLayoutEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

type LazyImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  priority?: boolean;
};

const VIEWPORT_MARGIN = 280;

export function LazyImage({
  priority = false,
  src,
  alt = '',
  loading,
  decoding,
  fetchPriority,
  ...rest
}: LazyImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [activeSrc, setActiveSrc] = useState<string | undefined>(priority && typeof src === 'string' ? src : undefined);

  useLayoutEffect(() => {
    if (typeof src !== 'string' || !src) {
      setActiveSrc(undefined);
      return;
    }

    if (priority) {
      setActiveSrc(src);
      return;
    }

    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setActiveSrc(src);
      return;
    }

    const rect = element.getBoundingClientRect();
    const nearViewport = rect.top < window.innerHeight + VIEWPORT_MARGIN && rect.bottom > -VIEWPORT_MARGIN;
    if (nearViewport) {
      setActiveSrc(src);
      return;
    }

    setActiveSrc(undefined);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActiveSrc(src);
          observer.disconnect();
        }
      },
      { rootMargin: `${VIEWPORT_MARGIN}px 0px` }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [priority, src]);

  return (
    <img
      ref={ref}
      alt={alt}
      {...(activeSrc ? { src: activeSrc } : {})}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      decoding={decoding ?? 'async'}
      fetchPriority={fetchPriority ?? (priority ? 'high' : 'low')}
      {...rest}
    />
  );
}
