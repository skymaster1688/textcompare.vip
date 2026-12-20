import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { DiffStatsBar } from './components/DiffStatsBar';
import { DiffOptionsBar } from './components/DiffOptionsBar';
import { FormatToolbar } from './components/FormatToolbar';
import { SplitDiffView } from './components/SplitDiffView';
import { UnifiedDiffView } from './components/UnifiedDiffView';
import { Hero } from './components/Hero';
import { SeoSection } from './components/SeoSection';
import { Footer } from './components/Footer';
import { ExportModal } from './components/ExportModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { SAMPLE_PRESETS } from './utils/sampleData';
import {
  computeSplitDiff,
  computeUnifiedDiff,
  tryFormatJson,
  sortLinesAlphabetically,
  removeEmptyLines
} from './utils/diffUtils';
import {
  DiffViewMode,
  DiffGranularity,
  DiffOptions,
  SamplePreset,
  ThemeMode
} from './types';

const isBrowser = typeof window !== 'undefined';

export default function App() {
  // Theme State with LocalStorage Persistence (SSR-safe)
  // SSR/hydration-safe: always start from the prerendered light markup,
  // then restore the user's preference after hydration to avoid a mismatch.
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    if (!isBrowser) return;
    const saved = localStorage.getItem('text_compare_theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('text_compare_theme', next);
      return next;
    });
  }, []);

  // Update HTML class for dark mode tailwind compatibility
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // JSON preset as default — homepage leads with JSON Compare / JSON Formatter
  const defaultPreset = SAMPLE_PRESETS.find((p) => p.category === 'json') ?? SAMPLE_PRESETS[0];

  const [leftText, setLeftText] = useState<string>(defaultPreset.left);
  const [rightText, setRightText] = useState<string>(defaultPreset.right);

  const [viewMode, setViewMode] = useState<DiffViewMode>('split');
  const [granularity, setGranularity] = useState<DiffGranularity>('word');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [mobileTab, setMobileTab] = useState<'left' | 'right'>('left');

  const [options, setOptions] = useState<DiffOptions>({
    ignoreWhitespace: false,
    ignoreCase: false,
    ignoreLineEndings: true,
    trimLines: false,
    showLineNumbers: true,
    syncScroll: true,
    wrapLines: false,
    onlyShowDifferences: false,
  });

  const [currentDiffIndex, setCurrentDiffIndex] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  // Copy feedback state
  const [copiedSide, setCopiedSide] = useState<'left' | 'right' | 'both' | null>(null);

  // Compute diff result whenever input text, options, or granularity changes
  const { splitData, unifiedData, stats } = useMemo(() => {
    const split = computeSplitDiff(leftText, rightText, options, granularity);
    const unified = computeUnifiedDiff(leftText, rightText, options, granularity);
    return {
      splitData: split.lines,
      unifiedData: unified.lines,
      stats: split.stats,
    };
  }, [leftText, rightText, options, granularity]);

  // Adjust active diff index if stats change
  useEffect(() => {
    if (stats.diffCount === 0) {
      setCurrentDiffIndex(0);
    } else if (currentDiffIndex > stats.diffCount || currentDiffIndex === 0) {
      setCurrentDiffIndex(1);
    }
  }, [stats.diffCount, currentDiffIndex]);

  // Diff Navigation handlers
  const handlePrevDiff = useCallback(() => {
    if (stats.diffCount === 0) return;
    setCurrentDiffIndex((prev) => (prev > 1 ? prev - 1 : stats.diffCount));
  }, [stats.diffCount]);

  const handleNextDiff = useCallback(() => {
    if (stats.diffCount === 0) return;
    setCurrentDiffIndex((prev) => (prev < stats.diffCount ? prev + 1 : 1));
  }, [stats.diffCount]);

  // Swap Original & Modified
  const handleSwap = useCallback(() => {
    const temp = leftText;
    setLeftText(rightText);
    setRightText(temp);
  }, [leftText, rightText]);

  // Clear both
  const handleClear = useCallback(() => {
    setLeftText('');
    setRightText('');
  }, []);

  // Preset Selection
  const handleSelectPreset = (preset: SamplePreset) => {
    setLeftText(preset.left);
    setRightText(preset.right);
    setIsEditing(false);
  };

  // Panel copy helpers
  const handleCopyPanel = (side: 'left' | 'right') => {
    if (!isBrowser) return;
    const textToCopy = side === 'left' ? leftText : rightText;
    navigator.clipboard?.writeText(textToCopy);
    setCopiedSide(side);
    setTimeout(() => setCopiedSide(null), 2000);
  };

  const handleCopyAll = () => {
    if (!isBrowser) return;
    const combined = `=== ORIGINAL ===\n${leftText}\n\n=== MODIFIED ===\n${rightText}`;
    navigator.clipboard?.writeText(combined);
    setCopiedSide('both');
    setTimeout(() => setCopiedSide(null), 2000);
  };

  // Formatters
  const handleFormatJson = (side: 'left' | 'right') => {
    const targetText = side === 'left' ? leftText : rightText;
    const { formatted } = tryFormatJson(targetText);
    if (side === 'left') setLeftText(formatted);
    else setRightText(formatted);
  };

  const handleSortLines = (side: 'left' | 'right') => {
    const targetText = side === 'left' ? leftText : rightText;
    const sorted = sortLinesAlphabetically(targetText);
    if (side === 'left') setLeftText(sorted);
    else setRightText(sorted);
  };

  const handleRemoveEmptyLines = (side: 'left' | 'right') => {
    const targetText = side === 'left' ? leftText : rightText;
    const cleaned = removeEmptyLines(targetText);
    if (side === 'left') setLeftText(cleaned);
    else setRightText(cleaned);
  };

  // Global Keyboard Shortcuts
  useEffect(() => {
    if (!isBrowser) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement?.tagName;
      if (active === 'TEXTAREA' || active === 'INPUT') {
        return;
      }

      if (e.altKey && (e.key === 'n' || e.key === 'N' || e.key === 'ArrowDown')) {
        e.preventDefault();
        handleNextDiff();
      } else if (e.altKey && (e.key === 'p' || e.key === 'P' || e.key === 'ArrowUp')) {
        e.preventDefault();
        handlePrevDiff();
      } else if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        handleSwap();
      } else if (e.altKey && (e.key === 'e' || e.key === 'E')) {
        e.preventDefault();
        setIsExportOpen(true);
      } else if (e.altKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        handleClear();
      } else if (e.altKey && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        setIsHelpOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextDiff, handlePrevDiff, handleSwap, handleClear]);

  // Drag and drop file handler
  const handleDrop = (e: React.DragEvent<HTMLDivElement>, side: 'left' | 'right') => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (typeof content === 'string') {
          if (side === 'left') setLeftText(content);
          else setRightText(content);
        }
      };
      reader.readAsText(file);
    }
  };

  const isDark = theme === 'dark';

  const scrollToWorkspace = useCallback(() => {
    if (!isBrowser) return;
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const loadJsonPreset = useCallback(() => {
    const preset = SAMPLE_PRESETS.find((p) => p.category === 'json');
    if (preset) {
      setLeftText(preset.left);
      setRightText(preset.right);
      setIsEditing(false);
    }
    scrollToWorkspace();
  }, [scrollToWorkspace]);

  return (
    <div
      className="min-h-screen flex flex-col font-sans antialiased transition-colors"
      style={{ background: 'var(--a7s-paper)', color: 'var(--a7s-ink)' }}
    >
      {/* Scrollable Container with sticky header & flexible diff viewport */}
      <div className="flex flex-col flex-1">
        {/* Top Header */}
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectPreset={handleSelectPreset}
          onSwap={handleSwap}
          onClear={handleClear}
          onOpenExport={() => setIsExportOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          copiedSide={copiedSide}
          onCopyAll={handleCopyAll}
        />

        {/* Editorial JSON-first masthead */}
        <Hero theme={theme} onTryJson={loadJsonPreset} onScrollToWorkspace={scrollToWorkspace} />

        {/* Stats Summary Bar */}
        <DiffStatsBar
          theme={theme}
          stats={stats}
          currentDiffIndex={currentDiffIndex}
          totalDiffs={stats.diffCount}
          onPrevDiff={handlePrevDiff}
          onNextDiff={handleNextDiff}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Options Bar */}
        <DiffOptionsBar
          theme={theme}
          viewMode={viewMode}
          setViewMode={setViewMode}
          granularity={granularity}
          setGranularity={setGranularity}
          options={options}
          setOptions={setOptions}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
        />

        {/* Main Diff / Editor Workspace */}
        <main
          id="workspace"
          className="h-[68vh] min-h-[480px] flex flex-col relative overflow-hidden scroll-mt-16 border-b"
          style={{ borderColor: 'var(--a7s-hairline)' }}
        >
          {isEditing ? (
            /* Dual Textarea Edit Mode */
            <div className="flex-1 flex flex-col md:grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800 min-h-0 overflow-hidden">
              {/* Mobile Editor Tab Switcher */}
              <div className="flex md:hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-1">
                <button
                  onClick={() => setMobileTab('left')}
                  className={`flex-1 py-1 text-xs font-semibold rounded ${
                    mobileTab === 'left'
                      ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Original (Left)
                </button>
                <button
                  onClick={() => setMobileTab('right')}
                  className={`flex-1 py-1 text-xs font-semibold rounded ${
                    mobileTab === 'right'
                      ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Modified (Right)
                </button>
              </div>

              {/* Left Panel Editor */}
              <div
                className={`flex flex-col h-full overflow-hidden ${
                  mobileTab === 'left' ? 'flex' : 'hidden md:flex'
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, 'left')}
              >
                <FormatToolbar
                  theme={theme}
                  side="left"
                  title="Original (Left)"
                  text={leftText}
                  onTextChange={setLeftText}
                  onFormatJson={() => handleFormatJson('left')}
                  onSortLines={() => handleSortLines('left')}
                  onRemoveEmptyLines={() => handleRemoveEmptyLines('left')}
                  copied={copiedSide === 'left'}
                  onCopy={() => handleCopyPanel('left')}
                />
                <textarea
                  value={leftText}
                  onChange={(e) => setLeftText(e.target.value)}
                  placeholder="Paste or type original text here..."
                  spellCheck={false}
                  className={`flex-1 w-full p-4 font-mono text-xs leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500/50 scrollbar-thin ${
                    isDark
                      ? 'bg-slate-950 text-slate-200 scrollbar-thumb-slate-800'
                      : 'bg-white text-slate-900 scrollbar-thumb-slate-300'
                  }`}
                />
              </div>

              {/* Right Panel Editor */}
              <div
                className={`flex flex-col h-full overflow-hidden ${
                  mobileTab === 'right' ? 'flex' : 'hidden md:flex'
                }`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, 'right')}
              >
                <FormatToolbar
                  theme={theme}
                  side="right"
                  title="Modified (Right)"
                  text={rightText}
                  onTextChange={setRightText}
                  onFormatJson={() => handleFormatJson('right')}
                  onSortLines={() => handleSortLines('right')}
                  onRemoveEmptyLines={() => handleRemoveEmptyLines('right')}
                  copied={copiedSide === 'right'}
                  onCopy={() => handleCopyPanel('right')}
                />
                <textarea
                  value={rightText}
                  onChange={(e) => setRightText(e.target.value)}
                  placeholder="Paste or type modified text here..."
                  spellCheck={false}
                  className={`flex-1 w-full p-4 font-mono text-xs leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500/50 scrollbar-thin ${
                    isDark
                      ? 'bg-slate-950 text-slate-200 scrollbar-thumb-slate-800'
                      : 'bg-white text-slate-900 scrollbar-thumb-slate-300'
                  }`}
                />
              </div>
            </div>
          ) : (
            /* Diff Render View Mode */
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              {viewMode === 'split' ? (
                <SplitDiffView
                  theme={theme}
                  lines={splitData}
                  options={options}
                  currentDiffIndex={currentDiffIndex}
                  searchQuery={searchQuery}
                />
              ) : (
                <UnifiedDiffView
                  theme={theme}
                  lines={unifiedData}
                  options={options}
                  currentDiffIndex={currentDiffIndex}
                  searchQuery={searchQuery}
                />
              )}
            </div>
          )}
        </main>

        {/* SEO Description Section below Comparison workspace */}
        <SeoSection theme={theme} />

        {/* Footer */}
        <Footer
          theme={theme}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenExport={() => setIsExportOpen(true)}
        />
      </div>

      {/* Modals */}
      <ExportModal
        theme={theme}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        leftText={leftText}
        rightText={rightText}
        stats={stats}
      />

      <ShortcutsModal
        theme={theme}
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
}