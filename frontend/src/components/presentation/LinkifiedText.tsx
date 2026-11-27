import React from 'react';

const URL_PATTERN = /https?:\/\/[^\s<>"']+/gi;
const TRAILING_URL_PUNCTUATION = /[.,!?;:،؛؟»”’)\]}]+$/u;

export const safeHttpUrl = (value?: string | null): string | null => {
  if (!value?.trim()) return null;
  const trimmed = value.trim();
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
};

export const LinkifiedText: React.FC<{ text?: string | null; className?: string }> = ({ text, className = '' }) => {
  const source = text ?? '';
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  URL_PATTERN.lastIndex = 0;
  while ((match = URL_PATTERN.exec(source)) !== null) {
    const raw = match[0];
    const punctuation = raw.match(TRAILING_URL_PUNCTUATION)?.[0] ?? '';
    const candidate = punctuation ? raw.slice(0, -punctuation.length) : raw;
    const href = safeHttpUrl(candidate);
    if (!href) continue;

    nodes.push(source.slice(lastIndex, match.index));
    nodes.push(
      <a
        key={`${match.index}-${href}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        dir="auto"
        className="break-all font-medium text-cyan-700 underline decoration-cyan-500/60 underline-offset-2 hover:text-cyan-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
      >
        {candidate}
      </a>
    );
    if (punctuation) nodes.push(punctuation);
    lastIndex = match.index + raw.length;
  }
  nodes.push(source.slice(lastIndex));

  return <span className={`whitespace-pre-wrap [unicode-bidi:plaintext] ${className}`}>{nodes}</span>;
};
