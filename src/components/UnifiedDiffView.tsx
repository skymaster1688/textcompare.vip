import React, { useRef, useEffect } from 'react';
import { UnifiedLine, DiffOptions, Chunk, ThemeMode } from '../types';

interface UnifiedDiffViewProps {
  theme: ThemeMode;
  lines: UnifiedLine[];
  options: DiffOptions;
  currentDiffIndex: number;
  searchQuery: string;
}

export const UnifiedDiffView: React.FC<UnifiedDiffViewProps> = ({
  theme,
  lines,
  options,
  currentDiffIndex,
  searchQuery,
}) => {
  const isDark = theme === 'dark';
  const containerRef = useRef<HTMLDivElement>(null);
  const activeDiffRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (currentDiffIndex > 0 && activeDiffRef.current) {
      activeDiffRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentDiffIndex]);

  const renderChunks = (chunks: Chunk[] | undefined, defaultText: string) => {
    if (!chunks || chunks.length === 0) {
      return renderTextWithSearch(defaultText);
    }

    return chunks.map((chunk, idx) => {
      let chunkClass = '';
      if (chunk.added) {
        chunkClass = isDark
          ? 'bg-emerald-500/35 text-emerald-200 font-semibold px-0.5 rounded border-b border-emerald-400/50'
          : 'bg-emerald-200 text-emerald-950 font-semibold px-0.5 rounded border-b border-emerald-500';
      } else if (chunk.removed) {
        chunkClass = isDark
          ? 'bg-rose-500/40 text-rose-200 font-semibold px-0.5 rounded border-b border-rose-400/50 line-through decoration-rose-400/70'
          : 'bg-rose-200 text-rose-950 font-semibold px-0.5 rounded border-b border-rose-500 line-through decoration-rose-600';
      }

      return (
        <span key={idx} className={chunkClass}>
          {renderTextWithSearch(chunk.value)}
        </span>
      );
    });
  };

  const renderTextWithSearch = (text: string) => {
    if (!searchQuery || searchQuery.trim() === '') {
      return text;
    }

    const parts = text.split(new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === searchQuery.toLowerCase() ? (
        <mark key={index} className="bg-amber-400 text-slate-950 px-0.5 rounded font-bold">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const filteredLines = options.onlyShowDifferences
    ? lines.filter((line) => line.type !== 'unchanged')
    : lines;

  return (
    <div
      ref={containerRef}
      className={`flex-1 font-mono text-[13px] leading-relaxed overflow-auto p-0 scrollbar-thin select-text min-h-0 ${
        isDark
          ? 'bg-slate-950 text-slate-100 scrollbar-thumb-slate-800'
          : 'bg-white text-slate-900 scrollbar-thumb-slate-300'
      }`}
    >
      <div className="min-w-full inline-block">
        {filteredLines.map((line, idx) => {
          const isCurrentActive = line.diffIndex === currentDiffIndex;

          let rowBg = isDark ? 'hover:bg-slate-900/50' : 'hover:bg-slate-100/70';
          let symbol = ' ';
          let symbolColor = 'text-slate-400';

          if (line.type === 'added') {
            rowBg = isDark
              ? 'bg-emerald-950/40 text-emerald-200 border-l-2 border-emerald-500'
              : 'bg-emerald-50/90 text-emerald-950 border-l-2 border-emerald-500';
            symbol = '+';
            symbolColor = isDark ? 'text-emerald-400 font-bold' : 'text-emerald-700 font-bold';
          } else if (line.type === 'removed') {
            rowBg = isDark
              ? 'bg-rose-950/40 text-rose-200 border-l-2 border-rose-500'
              : 'bg-rose-50/90 text-rose-950 border-l-2 border-rose-500';
            symbol = '-';
            symbolColor = isDark ? 'text-rose-400 font-bold' : 'text-rose-700 font-bold';
          }

          if (isCurrentActive && line.diffIndex) {
            rowBg += isDark
              ? ' ring-1 ring-amber-400/80 bg-amber-900/40'
              : ' ring-1 ring-amber-500 bg-amber-100';
          }

          return (
            <div
              key={`unified-${idx}`}
              ref={isCurrentActive ? activeDiffRef : null}
              className={`flex items-baseline ${rowBg} transition-colors ${
                options.wrapLines ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'
              }`}
            >
              {/* Line numbers */}
              {options.showLineNumbers && (
                <div
                  className={`flex shrink-0 text-[11px] font-mono select-none border-r ${
                    isDark
                      ? 'text-slate-600 bg-slate-900/40 border-slate-800/80'
                      : 'text-slate-400 bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="w-10 text-right px-1.5 py-0.5">
                    {line.leftLineNum ?? ''}
                  </span>
                  <span
                    className={`w-10 text-right px-1.5 py-0.5 border-l ${
                      isDark ? 'border-slate-800/40' : 'border-slate-200/80'
                    }`}
                  >
                    {line.rightLineNum ?? ''}
                  </span>
                </div>
              )}

              {/* Marker +/- */}
              <span className={`w-6 shrink-0 text-center select-none ${symbolColor}`}>
                {symbol}
              </span>

              {/* Text content */}
              <div className="flex-1 px-2 py-0.5 overflow-x-auto">
                {renderChunks(line.chunks, line.text)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
