import React from 'react';
import {
  Columns2,
  Rows3,
  AlignLeft,
  CaseSensitive,
  WrapText,
  Hash,
  Eye,
  Check,
  FileCode,
  GitCompare
} from 'lucide-react';
import { DiffOptions, DiffGranularity, DiffViewMode, ThemeMode } from '../types';

interface DiffOptionsBarProps {
  theme: ThemeMode;
  viewMode: DiffViewMode;
  setViewMode: (mode: DiffViewMode) => void;
  granularity: DiffGranularity;
  setGranularity: (g: DiffGranularity) => void;
  options: DiffOptions;
  setOptions: React.Dispatch<React.SetStateAction<DiffOptions>>;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
}

export const DiffOptionsBar: React.FC<DiffOptionsBarProps> = ({
  theme,
  viewMode,
  setViewMode,
  granularity,
  setGranularity,
  options,
  setOptions,
  isEditing,
  setIsEditing,
}) => {
  const isDark = theme === 'dark';

  const toggleOption = (key: keyof DiffOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      className={`border-b px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-3 select-none transition-colors ${
        isDark
          ? 'bg-slate-900 border-slate-800 text-slate-200'
          : 'bg-white border-slate-200 text-slate-700'
      }`}
    >
      {/* Left group: Edit/Diff switch + View Modes & Granularity */}
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        {/* Edit Inputs / Diff View — desktop (mobile keeps its copy in the header) */}
        <div
          className={`hidden md:flex items-center p-1 rounded-lg border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            onClick={() => setIsEditing(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
              isEditing
                ? 'bg-indigo-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Edit Inputs</span>
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
              !isEditing
                ? 'bg-indigo-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span>Diff View</span>
          </button>
        </div>

        {/* View Mode Segmented Control */}
        <div
          className={`flex items-center p-1 rounded-lg border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            onClick={() => setViewMode('split')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
              viewMode === 'split'
                ? 'bg-indigo-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span>Split View</span>
          </button>
          <button
            onClick={() => setViewMode('unified')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all font-medium ${
              viewMode === 'unified'
                ? 'bg-indigo-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Rows3 className="w-3.5 h-3.5" />
            <span>Unified View</span>
          </button>
        </div>

        {/* Granularity Selector */}
        <div
          className={`flex items-center gap-1 p-1 rounded-lg border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <span className="text-slate-400 font-medium px-1.5 hidden sm:inline">Diff:</span>
          <button
            onClick={() => setGranularity('line')}
            className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
              granularity === 'line'
                ? isDark
                  ? 'bg-slate-800 text-indigo-300 font-semibold'
                  : 'bg-white text-indigo-600 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            By Line
          </button>
          <button
            onClick={() => setGranularity('word')}
            className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
              granularity === 'word'
                ? isDark
                  ? 'bg-slate-800 text-indigo-300 font-semibold'
                  : 'bg-white text-indigo-600 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            By Word
          </button>
          <button
            onClick={() => setGranularity('char')}
            className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${
              granularity === 'char'
                ? isDark
                  ? 'bg-slate-800 text-indigo-300 font-semibold'
                  : 'bg-white text-indigo-600 shadow-sm font-semibold'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            By Char
          </button>
        </div>
      </div>

      {/* Right group: Option Toggles */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {/* Ignore Whitespace */}
        <button
          onClick={() => toggleOption('ignoreWhitespace')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md border text-xs transition-all ${
            options.ignoreWhitespace
              ? isDark
                ? 'bg-indigo-950/50 text-indigo-300 border-indigo-700/60 font-medium'
                : 'bg-indigo-50 text-indigo-700 border-indigo-200 font-medium'
              : isDark
              ? 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
          }`}
          title="Ignore trailing spaces and whitespace differences"
        >
          <AlignLeft className="w-3.5 h-3.5" />
          <span>Ignore Space</span>
          {options.ignoreWhitespace && <Check className="w-3 h-3 text-indigo-500" />}
        </button>

        {/* Ignore Case */}
        <button
          onClick={() => toggleOption('ignoreCase')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md border text-xs transition-all ${
            options.ignoreCase
              ? isDark
                ? 'bg-indigo-950/50 text-indigo-300 border-indigo-700/60 font-medium'
                : 'bg-indigo-50 text-indigo-700 border-indigo-200 font-medium'
              : isDark
              ? 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
          }`}
          title="Case-insensitive comparison"
        >
          <CaseSensitive className="w-3.5 h-3.5" />
          <span>Ignore Case</span>
          {options.ignoreCase && <Check className="w-3 h-3 text-indigo-500" />}
        </button>

        {/* Line Numbers */}
        <button
          onClick={() => toggleOption('showLineNumbers')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md border text-xs transition-all ${
            options.showLineNumbers
              ? isDark
                ? 'bg-slate-800 text-slate-200 border-slate-700 font-medium'
                : 'bg-slate-200 text-slate-900 border-slate-300 font-medium'
              : isDark
              ? 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
              : 'bg-slate-100 text-slate-500 border-slate-200 hover:text-slate-800'
          }`}
          title="Toggle line numbers column"
        >
          <Hash className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Line #</span>
        </button>

        {/* Wrap Lines */}
        <button
          onClick={() => toggleOption('wrapLines')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md border text-xs transition-all ${
            options.wrapLines
              ? isDark
                ? 'bg-slate-800 text-slate-200 border-slate-700 font-medium'
                : 'bg-slate-200 text-slate-900 border-slate-300 font-medium'
              : isDark
              ? 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300'
              : 'bg-slate-100 text-slate-500 border-slate-200 hover:text-slate-800'
          }`}
          title="Wrap long lines"
        >
          <WrapText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Wrap</span>
        </button>

        {/* Only Differences */}
        <button
          onClick={() => toggleOption('onlyShowDifferences')}
          className={`flex items-center gap-1 px-2 py-1 rounded-md border text-xs transition-all ${
            options.onlyShowDifferences
              ? isDark
                ? 'bg-amber-950/50 text-amber-300 border-amber-700/60 font-medium'
                : 'bg-amber-50 text-amber-800 border-amber-200 font-medium'
              : isDark
              ? 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
          }`}
          title="Only display lines with changes"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Only Diffs</span>
          {options.onlyShowDifferences && <Check className="w-3 h-3 text-amber-500" />}
        </button>
      </div>
    </div>
  );
};
