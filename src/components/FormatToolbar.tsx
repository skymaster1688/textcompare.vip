import React, { useRef } from 'react';
import {
  Upload,
  Copy,
  Check,
  Code2,
  ArrowUpDown,
  ListFilter
} from 'lucide-react';
import { ThemeMode } from '../types';

interface FormatToolbarProps {
  theme: ThemeMode;
  side: 'left' | 'right';
  title: string;
  badgeColor?: string;
  text: string;
  onTextChange: (newText: string) => void;
  onFormatJson: () => void;
  onSortLines: () => void;
  onRemoveEmptyLines: () => void;
  copied: boolean;
  onCopy: () => void;
}

export const FormatToolbar: React.FC<FormatToolbarProps> = ({
  theme,
  side,
  title,
  text,
  onTextChange,
  onFormatJson,
  onSortLines,
  onRemoveEmptyLines,
  copied,
  onCopy,
}) => {
  const isDark = theme === 'dark';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (typeof content === 'string') {
        onTextChange(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const lineCount = text ? text.split('\n').length : 0;
  const charCount = text ? text.length : 0;

  return (
    <div
      className={`border-b px-3 py-2 text-xs flex items-center justify-between flex-wrap gap-2 select-none transition-colors ${
        isDark
          ? 'bg-slate-900 border-slate-800 text-slate-200'
          : 'bg-slate-100 border-slate-200 text-slate-700'
      }`}
    >
      {/* Title & Stats */}
      <div className="flex items-center gap-2">
        <span
          className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
            side === 'left'
              ? isDark
                ? 'bg-rose-950/60 text-rose-300 border border-rose-800/60'
                : 'bg-rose-100 text-rose-800 border border-rose-200'
              : isDark
              ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60'
              : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
          }`}
        >
          {title}
        </span>
        <span className="text-slate-500 dark:text-slate-400 text-[11px] font-mono hidden sm:inline">
          {lineCount} {lineCount === 1 ? 'line' : 'lines'} • {charCount} chars
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {/* Format JSON */}
        <button
          onClick={onFormatJson}
          title="Format as JSON"
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors ${
            isDark
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
          }`}
        >
          <Code2 className="w-3 h-3 text-indigo-500" />
          <span className="hidden md:inline">Format JSON</span>
        </button>

        {/* Sort Lines */}
        <button
          onClick={onSortLines}
          title="Sort lines alphabetically"
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors ${
            isDark
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
          }`}
        >
          <ArrowUpDown className="w-3 h-3 text-amber-500" />
          <span className="hidden md:inline">Sort</span>
        </button>

        {/* Remove Empty */}
        <button
          onClick={onRemoveEmptyLines}
          title="Remove blank lines"
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors ${
            isDark
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
          }`}
        >
          <ListFilter className="w-3 h-3 text-teal-500" />
          <span className="hidden md:inline">Trim Blanks</span>
        </button>

        {/* Upload File */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept=".txt,.json,.js,.ts,.jsx,.tsx,.py,.md,.html,.css,.csv,.xml,.sql,.log,.jsonld"
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          title="Upload file from device"
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors ${
            isDark
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
          }`}
        >
          <Upload className="w-3 h-3 text-blue-500" />
          <span>Upload</span>
        </button>

        {/* Copy */}
        <button
          onClick={onCopy}
          title="Copy panel text"
          className={`flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors ${
            isDark
              ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-sm'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-slate-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
