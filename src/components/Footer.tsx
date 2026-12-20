import React from 'react';
import { GitCompare, ShieldCheck, Heart, Keyboard } from 'lucide-react';
import { ThemeMode } from '../types';

interface FooterProps {
  theme: ThemeMode;
  onOpenHelp: () => void;
  onOpenExport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onOpenHelp, onOpenExport }) => {
  const isDark = theme === 'dark';

  return (
    <footer
      className="py-8 px-4 md:px-8 text-xs select-none transition-colors"
      style={{
        background: 'var(--a7s-vellum)',
        borderTop: '1px solid var(--a7s-hairline)',
        color: 'var(--a7s-ink-muted)',
      }}
    >
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left branding & copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shadow-sm"
              style={{ background: 'var(--a7s-seal)', color: 'var(--a7s-on-ink)' }}
            >
              <GitCompare className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold" style={{ fontFamily: 'var(--a7s-serif)', color: 'var(--a7s-ink)' }}>
              Text Compare
            </span>
          </div>

          <span className="hidden sm:inline text-slate-500">•</span>

          <p className="text-slate-500 dark:text-slate-400 text-xs">
            © {new Date().getFullYear()} Online Text & Code Diff Tool. All rights reserved.
          </p>
        </div>

        {/* Center security badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Browser Local & Client-Side Execution</span>
        </div>

        {/* Right actions & shortcuts */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <button
            onClick={onOpenHelp}
            className="flex items-center gap-1.5 hover:text-indigo-500 transition-colors"
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>Shortcuts (Alt+H)</span>
          </button>

          <button
            onClick={onOpenExport}
            className="hover:text-indigo-500 transition-colors"
          >
            Export Patch
          </button>

          <span className="text-slate-500">•</span>

          <div className="flex items-center gap-1 text-slate-500 text-[11px]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>for Developers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
