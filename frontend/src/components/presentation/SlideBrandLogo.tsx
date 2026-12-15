import React from 'react';

export const SlideBrandLogo: React.FC<{ logoUrl?: string; isAr?: boolean; isDark?: boolean; className?: string }> = ({ logoUrl, isAr = true, isDark = false, className = '' }) => {
  if (!logoUrl?.trim()) return null;
  const resolvedLogoUrl = /smart-school-student/i.test(logoUrl)
    ? `/brand-logos/smart-school-student-${isDark ? 'transparent' : 'dark'}.png`
    : /smartdevco/i.test(logoUrl)
      ? `/brand-logos/smartdevco-${isDark ? 'transparent' : 'dark'}.png`
      : logoUrl;
  return <div dir="ltr" className={`flex h-14 w-full shrink-0 items-center justify-start ${className}`}>
    <img
      src={resolvedLogoUrl}
      alt={isAr ? 'شعار العرض' : 'Presentation logo'}
      className="h-auto w-auto max-h-12 max-w-48 object-contain object-left drop-shadow-[0_1px_3px_rgba(15,23,42,0.65)]"
      onError={event => { event.currentTarget.parentElement?.remove(); }}
    />
  </div>;
};
