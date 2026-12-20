import React from 'react';
import { X, Keyboard } from 'lucide-react';
import { ThemeMode } from '../types';

interface ShortcutsModalProps {
  theme: ThemeMode;
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ theme, isOpen, onClose }) => {
  const isDark = theme === 'dark';
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Alt + N', label: 'Jump to Next Difference' },
    { key: 'Alt + P', label: 'Jump to Previous Difference' },
    { key: 'Alt + S', label: 'Swap Original & Modified texts' },
    { key: 'Alt + E', label: 'Open Export modal' },
    { key: 'Alt + C', label: 'Clear both text panes' },
    { key: 'Alt + H', label: 'Open Shortcuts & Help' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div
        className={`border rounded-2xl max-w-md w-full p-6 shadow-2xl relative transition-colors ${
          isDark
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div
          className={`flex items-center justify-between border-b pb-4 mb-4 ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-indigo-500" />
            <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Keyboard Shortcuts & Help
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 mb-5">
          {shortcuts.map((sc, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs ${
                isDark
                  ? 'bg-slate-950 border-slate-800/80'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className={isDark ? 'text-slate-300 font-medium' : 'text-slate-700 font-medium'}>
                {sc.label}
              </span>
              <kbd
                className={`px-2 py-1 rounded font-mono text-[11px] font-semibold border ${
                  isDark
                    ? 'bg-slate-800 text-indigo-300 border-slate-700'
                    : 'bg-white text-indigo-600 border-slate-200 shadow-sm'
                }`}
              >
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div
          className={`p-3 rounded-xl border text-xs leading-relaxed ${
            isDark
              ? 'bg-slate-950/60 border-slate-800/60 text-slate-400'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <strong className={isDark ? 'text-slate-200 block mb-1' : 'text-slate-800 block mb-1'}>
            Tips for best diff performance:
          </strong>
          <ul className="list-disc list-inside space-y-1 text-[11px]">
            <li>Use <strong>By Word</strong> or <strong>By Character</strong> for intra-line text edits.</li>
            <li>Use <strong>Only Diffs</strong> to hide identical rows in large files.</li>
            <li>Drag & drop files directly onto input panels or click <strong>Upload</strong>.</li>
          </ul>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
