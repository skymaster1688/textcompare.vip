import React from 'react';
import {
  GitCompare,
  ArrowRightLeft,
  Trash2,
  Download,
  HelpCircle,
  FileCode,
  Sparkles,
  Sun,
  Moon
} from 'lucide-react';
import { SAMPLE_PRESETS } from '../utils/sampleData';
import { SamplePreset, ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectPreset: (preset: SamplePreset) => void;
  onSwap: () => void;
  onClear: () => void;
  onOpenExport: () => void;
  onOpenHelp: () => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  copiedSide: 'left' | 'right' | 'both' | null;
  onCopyAll: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  onSelectPreset,
  onSwap,
  onClear,
  onOpenExport,
  onOpenHelp,
  isEditing,
  setIsEditing,
}) => {
  const isDark = theme === 'dark';

  return (
    <header
      className="editorial-bar sticky top-0 z-30 px-4 py-2.5 select-none transition-colors"
      style={{
        background: 'color-mix(in srgb, var(--a7s-paper) 88%, transparent)',
        borderBottom: '1px solid var(--a7s-hairline)',
        color: 'var(--a7s-ink)',
      }}
    >
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-2.5">
        {/* Brand logo & title */}
        <div className="flex items-center justify-between w-full md:w-auto gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-[10px] flex items-center justify-center shadow-sm"
              style={{ background: 'var(--a7s-seal)', color: 'var(--a7s-on-ink)' }}
            >
              <GitCompare className="w-5 h-5" />
            </div>
            <div>
              <div
                className="text-base font-semibold flex items-center gap-2"
                style={{ fontFamily: 'var(--a7s-serif)', color: 'var(--a7s-ink)' }}
              >
                Text Compare
                <span
                  className="text-[9px] uppercase tracking-[0.14em] font-mono px-1.5 py-0.5 rounded"
                  style={{ background: 'var(--a7s-seal-soft)', color: 'var(--a7s-seal-text)', border: '1px solid var(--a7s-seal-line)' }}
                >
                  JSON
                </span>
              </div>
              <p className="text-[11px] font-sans hidden sm:block" style={{ color: 'var(--a7s-ink-muted)' }}>
                JSON compare, formatter &amp; text diff
              </p>
            </div>
          </div>

          {/* Mobile Theme Toggle & Mode switch */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              onClick={onToggleTheme}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div
              className={`flex items-center p-1 rounded-lg border ${
                isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                onClick={() => setIsEditing(true)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                  isEditing
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Edit
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                  !isEditing
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Diff
              </button>
            </div>
          </div>
        </div>

        {/* Center: Presets & Desktop Editor toggle */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center w-full md:w-auto">
          {/* Preset dropdown */}
          <div className="relative flex items-center">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">
                Samples:
              </span>
              <select
                onChange={(e) => {
                  const found = SAMPLE_PRESETS.find((p) => p.id === e.target.value);
                  if (found) onSelectPreset(found);
                }}
                defaultValue=""
                className="bg-transparent text-slate-800 dark:text-slate-100 font-medium focus:outline-none cursor-pointer pr-1"
              >
                <option value="" disabled className={isDark ? 'bg-slate-800' : 'bg-white'}>
                  Load Preset...
                </option>
                {SAMPLE_PRESETS.map((preset) => (
                  <option
                    key={preset.id}
                    value={preset.id}
                    className={isDark ? 'bg-slate-800 text-slate-100' : 'bg-white text-slate-900'}
                  >
                    {preset.name} ({preset.category.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mode Switcher on Desktop */}
          <div
            className={`hidden md:flex items-center p-1 rounded-lg border ${
              isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'
            }`}
          >
            <button
              onClick={() => setIsEditing(true)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                isEditing
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              Edit Inputs
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                !isEditing
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              Diff View
            </button>
          </div>
        </div>

        {/* Desktop Theme Toggle & Actions */}
        <div className="flex items-center gap-2 flex-wrap justify-end w-full md:w-auto">
          {/* Desktop Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
                : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            onClick={onSwap}
            title="Swap Original & Modified texts (Alt+S)"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-indigo-500" />
            <span className="hidden sm:inline">Swap</span>
          </button>

          <button
            onClick={onClear}
            title="Clear both sides"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              isDark
                ? 'bg-slate-800 hover:bg-rose-950/40 text-slate-300 hover:text-rose-300 border-slate-700 hover:border-rose-800'
                : 'bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-600 border-slate-200 hover:border-rose-200'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-rose-500" />
            <span className="hidden sm:inline">Clear</span>
          </button>

          <button
            onClick={onOpenExport}
            title="Export Patch or HTML"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>

          <button
            onClick={onOpenHelp}
            title="Shortcuts & Help"
            className={`p-1.5 rounded-lg border transition-colors ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
