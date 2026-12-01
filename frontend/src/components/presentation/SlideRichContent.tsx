import React from 'react';
import { LinkifiedText } from './LinkifiedText';

type ContentBlock =
  | { type: 'text'; lines: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

const cellsFromRow = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
const isTableRow = (line: string) => line.trim().startsWith('|') && line.trim().includes('|', 1);
const isTableDivider = (line: string) => {
  if (!isTableRow(line)) return false;
  const cells = cellsFromRow(line);
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/.test(cell.replace(/\s/g, '')));
};

const parseBlocks = (lines: string[]): ContentBlock[] => {
  const blocks: ContentBlock[] = [];
  let textLines: string[] = [];
  const flushText = () => {
    if (textLines.some(line => line.trim())) blocks.push({ type: 'text', lines: textLines });
    textLines = [];
  };

  for (let index = 0; index < lines.length;) {
    if (isTableRow(lines[index]) && isTableDivider(lines[index + 1] || '')) {
      flushText();
      const headers = cellsFromRow(lines[index]);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && isTableRow(lines[index])) {
        rows.push(cellsFromRow(lines[index]));
        index += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }
    textLines.push(lines[index]);
    index += 1;
  }

  flushText();
  return blocks;
};

const InlineContent: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return <>{parts.map((part, index) => part.startsWith('**') && part.endsWith('**')
    ? <strong key={index}><LinkifiedText text={part.slice(2, -2)} /></strong>
    : <LinkifiedText key={index} text={part} />)}</>;
};

export const SlideRichContent: React.FC<{ text?: string | null; className?: string; dir?: 'rtl' | 'ltr' }> = ({ text, className = '', dir }) => {
  const source = (text || '').replace(/\r\n?/g, '\n');
  if (!source.trim()) return null;

  return <div dir={dir} className={`min-w-0 space-y-3 ${className}`}>
    {parseBlocks(source.split('\n')).map((block, blockIndex) => block.type === 'table'
      ? <div key={`table-${blockIndex}`} className="max-w-full overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <table className="w-full min-w-[520px] border-collapse text-start text-sm">
            <thead className="bg-[#0b1f3a] text-white">
              <tr>{block.headers.map((cell, cellIndex) => <th key={cellIndex} scope="col" className="border-b border-white/15 px-4 py-3 font-bold"><InlineContent text={cell} /></th>)}</tr>
            </thead>
            <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
              {block.headers.map((_, cellIndex) => <td key={cellIndex} className="border-b border-slate-200 px-4 py-3 align-top text-slate-700 last:border-b-0"><InlineContent text={row[cellIndex] || ''} /></td>)}
            </tr>)}</tbody>
          </table>
        </div>
      : <div key={`text-${blockIndex}`} className="space-y-2">
          {block.lines.map((line, lineIndex) => {
            const value = line.trim();
            if (!value) return null;
            const heading = value.match(/^#{1,3}\s+(.+)$/);
            if (heading) return <h3 key={lineIndex} className="text-sm font-black"><InlineContent text={heading[1]} /></h3>;
            return <p key={lineIndex} className="whitespace-pre-wrap"><InlineContent text={value} /></p>;
          })}
        </div>)}
  </div>;
};

export const parseSlideContentBlocks = (lines: string[]) => parseBlocks(lines);

export const SlidePointContent: React.FC<{ points: string[]; dark?: boolean; className?: string; dir?: 'rtl' | 'ltr' }> = ({ points, dark = false, className = '', dir }) => {
  const blocks = parseBlocks(points.filter(point => point?.trim()));
  if (!blocks.length) return null;

  return <div dir={dir} className={`min-w-0 space-y-2 ${className}`}>
    {blocks.map((block, blockIndex) => block.type === 'table'
      ? <div key={`point-table-${blockIndex}`} className="min-w-0 rounded-xl bg-white p-2 shadow-sm sm:p-3">
          <SlideRichContent
            dir={dir}
            text={[
              `| ${block.headers.join(' | ')} |`,
              `| ${block.headers.map(() => '---').join(' | ')} |`,
              ...block.rows.map(row => `| ${row.join(' | ')} |`)
            ].join('\n')}
          />
        </div>
      : block.lines.filter(line => line.trim()).map((line, lineIndex) => {
          const text = line.replace(/^\s*[-–—•·]\s*/, '').trim();
          const heading = !/^\s*[-–—•·]\s*/.test(line);
          return heading
            ? <div key={`${blockIndex}-${lineIndex}`} className={`border-s-2 ps-3 pt-2 text-sm font-black ${dark ? 'border-cyan-300 text-white' : 'border-cyan-700 text-slate-900'}`}><InlineContent text={text} /></div>
            : <div key={`${blockIndex}-${lineIndex}`} className={`flex items-start gap-2 text-sm ${dark ? 'text-slate-200' : 'text-slate-700'}`}>
                <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dark ? 'bg-cyan-300' : 'bg-cyan-600'}`} />
                <span className="min-w-0 leading-6"><InlineContent text={text} /></span>
              </div>;
        }))}
  </div>;
};
