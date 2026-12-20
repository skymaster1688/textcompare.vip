import React, { useRef, useEffect } from 'react';
import { AlignedLine, DiffOptions, Chunk, ThemeMode } from '../types';

interface SplitDiffViewProps {
  theme: ThemeMode;
  lines: AlignedLine[];
  options: DiffOptions;
  currentDiffIndex: number;
  searchQuery: string;
}

export const SplitDiffView: React.FC<SplitDiffViewProps> = ({
  theme,
  lines,
  options,
  currentDiffIndex,
  searchQuery,
}) => {
  const isDark = theme === 'dark';
  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const isSyncingRef = useRef<boolean>(false);
  const activeDiffRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (source: 'left' | 'right') => {
    if (!options.syncScroll) return;
    if (isSyncingRef.current) return;

    isSyncingRef.current = true;
    const sourceEl = source === 'left' ? leftScrollRef.current : rightScrollRef.current;
    const targetEl = source === 'left' ? rightScrollRef.current : leftScrollRef.current;

    if (sourceEl && targetEl) {
      targetEl.scrollTop = sourceEl.scrollTop;
      targetEl.scrollLeft = sourceEl.scrollLeft;
    }

    requestAnimationFrame(() => {
      isSyncingRef.current = false;
    });
  };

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
      className={`flex-1 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x font-mono text-[13px] leading-relaxed overflow-hidden select-text min-h-0 ${
        isDark
          ? 'divide-slate-800 bg-slate-950 text-slate-100'
          : 'divide-slate-200 bg-white text-slate-900'
      }`}
    >
      {/* Left Pane: Original */}
      <div className="flex flex-col h-full overflow-hidden">
        <div
          className={`text-xs px-3 py-1.5 border-b flex items-center justify-between select-none ${
            isDark
              ? 'bg-slate-900/90 border-slate-800 text-slate-400'
              : 'bg-slate-100 border-slate-200 text-slate-600'
          }`}
        >
          <span className="font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Original (Left)
          </span>
          <span className="text-[11px] font-mono">
            {lines.filter((l) => l.leftLineNum !== undefined).length} lines
          </span>
        </div>

        <div
          ref={leftScrollRef}
          onScroll={() => handleScroll('left')}
          className="flex-1 overflow-auto p-0 scrollbar-thin scrollbar-thumb-slate-400 dark:scrollbar-thumb-slate-800"
        >
          {filteredLines.map((line, idx) => {
            const isCurrentActive = line.diffIndex === currentDiffIndex;

            let rowBg = isDark ? 'hover:bg-slate-900/50' : 'hover:bg-slate-100/70';
            if (line.type === 'removed') {
              rowBg = isDark
                ? 'bg-rose-950/40 text-rose-200 border-l-2 border-rose-500'
                : 'bg-rose-50/90 text-rose-950 border-l-2 border-rose-500';
            } else if (line.type === 'modified') {
              rowBg = isDark
                ? 'bg-amber-950/30 text-amber-100 border-l-2 border-amber-500'
                : 'bg-amber-50/90 text-amber-950 border-l-2 border-amber-500';
            } else if (line.type === 'added') {
              rowBg = isDark
                ? 'bg-slate-900/30 text-slate-600 opacity-50'
                : 'bg-slate-100/40 text-slate-300 opacity-50';
            }

            if (isCurrentActive && line.diffIndex) {
              rowBg += isDark
                ? ' ring-1 ring-amber-400/80 bg-amber-900/40'
                : ' ring-1 ring-amber-500 bg-amber-100';
            }

            return (
              <div
                key={`left-${idx}`}
                ref={isCurrentActive ? activeDiffRef : null}
                className={`flex items-baseline ${rowBg} transition-colors ${
                  options.wrapLines ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'
                }`}
              >
                {/* Line number */}
                {options.showLineNumbers && (
                  <span
                    className={`w-12 shrink-0 px-2 py-0.5 text-right font-mono text-[11px] select-none border-r ${
                      isDark
                        ? 'text-slate-600 bg-slate-900/40 border-slate-800/80'
                        : 'text-slate-400 bg-slate-50 border-slate-200'
                    }`}
                  >
                    {line.leftLineNum ?? ''}
                  </span>
                )}

                {/* Diff Symbol Marker */}
                <span className="w-5 shrink-0 text-center text-slate-400 select-none font-bold">
                  {line.type === 'removed' || line.type === 'modified' ? '-' : ' '}
                </span>

                {/* Content */}
                <div className="flex-1 px-2 py-0.5 overflow-x-auto">
                  {line.type === 'added' ? (
                    <span className="text-slate-400 dark:text-slate-700 italic select-none">
                      • • •
                    </span>
                  ) : (
                    renderChunks(line.leftChunks, line.leftText)
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Pane: Modified */}
      <div className="flex flex-col h-full overflow-hidden">
        <div
          className={`text-xs px-3 py-1.5 border-b flex items-center justify-between select-none ${
            isDark
              ? 'bg-slate-900/90 border-slate-800 text-slate-400'
              : 'bg-slate-100 border-slate-200 text-slate-600'
          }`}
        >
          <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Modified (Right)
          </span>
          <span className="text-[11px] font-mono">
            {lines.filter((l) => l.rightLineNum !== undefined).length} lines
          </span>
        </div>

        <div
          ref={rightScrollRef}
          onScroll={() => handleScroll('right')}
          className="flex-1 overflow-auto p-0 scrollbar-thin scrollbar-thumb-slate-400 dark:scrollbar-thumb-slate-800"
        >
          {filteredLines.map((line, idx) => {
            const isCurrentActive = line.diffIndex === currentDiffIndex;

            let rowBg = isDark ? 'hover:bg-slate-900/50' : 'hover:bg-slate-100/70';
            if (line.type === 'added') {
              rowBg = isDark
                ? 'bg-emerald-950/40 text-emerald-200 border-l-2 border-emerald-500'
                : 'bg-emerald-50/90 text-emerald-950 border-l-2 border-emerald-500';
            } else if (line.type === 'modified') {
              rowBg = isDark
                ? 'bg-amber-950/30 text-amber-100 border-l-2 border-amber-500'
                : 'bg-amber-50/90 text-amber-950 border-l-2 border-amber-500';
            } else if (line.type === 'removed') {
              rowBg = isDark
                ? 'bg-slate-900/30 text-slate-600 opacity-50'
                : 'bg-slate-100/40 text-slate-300 opacity-50';
            }

            if (isCurrentActive && line.diffIndex) {
              rowBg += isDark
                ? ' ring-1 ring-amber-400/80 bg-amber-900/40'
                : ' ring-1 ring-amber-500 bg-amber-100';
            }

            return (
              <div
                key={`right-${idx}`}
                className={`flex items-baseline ${rowBg} transition-colors ${
                  options.wrapLines ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'
                }`}
              >
                {/* Line number */}
                {options.showLineNumbers && (
                  <span
                    className={`w-12 shrink-0 px-2 py-0.5 text-right font-mono text-[11px] select-none border-r ${
                      isDark
                        ? 'text-slate-600 bg-slate-900/40 border-slate-800/80'
                        : 'text-slate-400 bg-slate-50 border-slate-200'
                    }`}
                  >
                    {line.rightLineNum ?? ''}
                  </span>
                )}

                {/* Diff Symbol Marker */}
                <span className="w-5 shrink-0 text-center text-slate-400 select-none font-bold">
                  {line.type === 'added' || line.type === 'modified' ? '+' : ' '}
                </span>

                {/* Content */}
                <div className="flex-1 px-2 py-0.5 overflow-x-auto">
                  {line.type === 'removed' ? (
                    <span className="text-slate-400 dark:text-slate-700 italic select-none">
                      • • •
                    </span>
                  ) : (
                    renderChunks(line.rightChunks, line.rightText)
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
