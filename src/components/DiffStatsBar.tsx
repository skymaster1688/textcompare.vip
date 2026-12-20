import React from 'react';
import {
  Plus,
  Minus,
  CheckCircle,
  Percent,
  ChevronUp,
  ChevronDown,
  Search,
  X
} from 'lucide-react';
import { DiffStats, ThemeMode } from '../types';

interface DiffStatsBarProps {
  theme: ThemeMode;
  stats: DiffStats;
  currentDiffIndex: number;
  totalDiffs: number;
  onPrevDiff: () => void;
  onNextDiff: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const DiffStatsBar: React.FC<DiffStatsBarProps> = ({
  theme,
  stats,
  currentDiffIndex,
  totalDiffs,
  onPrevDiff,
  onNextDiff,
  searchQuery,
  setSearchQuery,
}) => {
  const isDark = theme === 'dark';

  const getSimilarityBadge = (score: number) => {
    if (isDark) {
      if (score >= 90) return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      if (score >= 70) return 'bg-teal-500/15 text-teal-300 border-teal-500/30';
      if (score >= 40) return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    } else {
      if (score >= 90) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      if (score >= 70) return 'bg-teal-100 text-teal-800 border-teal-200';
      if (score >= 40) return 'bg-amber-100 text-amber-800 border-amber-200';
      return 'bg-rose-100 text-rose-800 border-rose-200';
    }
  };

  return (
    <div
      className={`border-b px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-3 select-none transition-colors ${
        isDark
          ? 'bg-slate-950 text-slate-200 border-slate-800/80'
          : 'bg-slate-50 text-slate-700 border-slate-200'
      }`}
    >
      {/* Metrics Badges */}
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        {/* Similarity Score */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono font-semibold border text-[11px] sm:text-xs ${getSimilarityBadge(
            stats.similarity
          )}`}
          title="Text similarity ratio based on match analysis"
        >
          <Percent className="w-3.5 h-3.5" />
          <span>{stats.similarity}% Match</span>
        </div>

        {/* Additions */}
        <div
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs border ${
            isDark
              ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800/60'
              : 'bg-emerald-100/70 text-emerald-700 border-emerald-200'
          }`}
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{stats.additions} added</span>
        </div>

        {/* Deletions */}
        <div
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs border ${
            isDark
              ? 'bg-rose-950/50 text-rose-400 border-rose-800/60'
              : 'bg-rose-100/70 text-rose-700 border-rose-200'
          }`}
        >
          <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{stats.deletions} removed</span>
        </div>

        {/* Unchanged */}
        <div
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs border hidden sm:flex ${
            isDark
              ? 'bg-slate-900 text-slate-400 border-slate-800'
              : 'bg-white text-slate-500 border-slate-200'
          }`}
        >
          <CheckCircle className="w-3.5 h-3.5" />
          <span>{stats.unchanged} unchanged</span>
        </div>
      </div>

      {/* Difference Stepper Navigator & Search */}
      <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
        {/* Search input */}
        <div className="relative flex items-center flex-1 sm:flex-initial">
          <Search className="w-3.5 h-3.5 absolute left-2.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search diff..."
            className={`pl-8 pr-7 py-1 rounded-md border text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full sm:w-44 ${
              isDark
                ? 'bg-slate-900 text-slate-200 border-slate-800'
                : 'bg-white text-slate-800 border-slate-200'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 text-slate-400 hover:text-slate-200"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Diff stepper */}
        <div
          className={`flex items-center rounded-md p-0.5 border ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <span className="px-2 font-mono text-slate-500 dark:text-slate-400 text-[11px] whitespace-nowrap">
            {totalDiffs > 0 ? (
              <>
                Diff <strong className={isDark ? 'text-slate-100' : 'text-slate-900'}>{currentDiffIndex}</strong> of{' '}
                <strong className={isDark ? 'text-slate-100' : 'text-slate-900'}>{totalDiffs}</strong>
              </>
            ) : (
              'No diffs'
            )}
          </span>

          <button
            onClick={onPrevDiff}
            disabled={totalDiffs === 0}
            title="Previous Difference (Alt+P)"
            className={`p-1.5 disabled:opacity-30 rounded transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onNextDiff}
            disabled={totalDiffs === 0}
            title="Next Difference (Alt+N)"
            className={`p-1.5 disabled:opacity-30 rounded transition-colors ${
              isDark ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
