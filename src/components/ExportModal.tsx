import React, { useState } from 'react';
import { X, Download, Copy, Check, FileText, Code, Laptop } from 'lucide-react';
import { generatePatchString } from '../utils/diffUtils';
import { generateOfflineHtml } from '../utils/offlineHtmlGenerator';
import { DiffStats, ThemeMode } from '../types';

interface ExportModalProps {
  theme: ThemeMode;
  isOpen: boolean;
  onClose: () => void;
  leftText: string;
  rightText: string;
  stats: DiffStats;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  theme,
  isOpen,
  onClose,
  leftText,
  rightText,
  stats,
}) => {
  const isDark = theme === 'dark';
  const [copiedPatch, setCopiedPatch] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [isDownloadingApp, setIsDownloadingApp] = useState(false);

  if (!isOpen) return null;

  const patchString = generatePatchString('original.txt', 'modified.txt', leftText, rightText);

  const handleDownloadStandaloneApp = () => {
    try {
      setIsDownloadingApp(true);
      const htmlText = generateOfflineHtml();
      const blob = new Blob([htmlText], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'TextCompare-Offline.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download offline app error:', err);
    } finally {
      setIsDownloadingApp(false);
    }
  };

  const handleDownloadPatch = () => {
    const blob = new Blob([patchString], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'changes.patch';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadHtml = () => {
    // Generate clean HTML diff report
    const lines = patchString.split('\n');
    const formattedLinesHtml = lines
      .map((line) => {
        const escaped = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        if (line.startsWith('+')) {
          return '<div class="line add">' + escaped + '</div>';
        } else if (line.startsWith('-')) {
          return '<div class="line del">' + escaped + '</div>';
        } else if (line.startsWith('@')) {
          return '<div class="line chunk-hdr">' + escaped + '</div>';
        } else {
          return '<div class="line">' + escaped + '</div>';
        }
      })
      .join('\n');

    const simScore = Math.round(stats.similarity);
    const addCount = stats.additions;
    const delCount = stats.deletions;
    const bgColor = isDark ? '#090d16' : '#f8fafc';
    const cardBg = isDark ? '#111827' : '#ffffff';
    const textColor = isDark ? '#e2e8f0' : '#1e293b';
    const borderColor = isDark ? '#1f2937' : '#e2e8f0';
    const codeBg = isDark ? '#030712' : '#f1f5f9';
    const addColor = isDark ? '#34d399' : '#047857';
    const delColor = isDark ? '#f87171' : '#b91c1c';

    const htmlContent = '<!DOCTYPE html>\n' +
'<html lang="en">\n' +
'<head>\n' +
'  <meta charset="UTF-8">\n' +
'  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
'  <title>Text Compare Difference Report</title>\n' +
'  <style>\n' +
'    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: ' + bgColor + '; color: ' + textColor + '; padding: 2rem 1rem; margin: 0; line-height: 1.5; }\n' +
'    .container { max-width: 960px; margin: 0 auto; }\n' +
'    .card { background: ' + cardBg + '; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border: 1px solid ' + borderColor + '; }\n' +
'    h1 { margin-top: 0; font-size: 1.5rem; color: #6366f1; }\n' +
'    .stats { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem; font-family: monospace; font-size: 0.85rem; font-weight: 600; }\n' +
'    .badge { padding: 0.35rem 0.85rem; border-radius: 9999px; }\n' +
'    .similarity { background: rgba(99,102,241,0.15); color: #6366f1; }\n' +
'    .added { background: rgba(16,185,129,0.15); color: #10b981; }\n' +
'    .removed { background: rgba(244,63,94,0.15); color: #f43f5e; }\n' +
'    .diff-box { background: ' + codeBg + '; padding: 1rem; border-radius: 8px; overflow-x: auto; font-family: monospace; font-size: 0.85rem; line-height: 1.6; border: 1px solid ' + borderColor + '; }\n' +
'    .line { white-space: pre-wrap; word-break: break-all; padding: 0.1rem 0.4rem; border-radius: 2px; }\n' +
'    .line.add { background: rgba(16,185,129,0.2); color: ' + addColor + '; }\n' +
'    .line.del { background: rgba(244,63,94,0.2); color: ' + delColor + '; }\n' +
'    .line.chunk-hdr { color: #818cf8; font-weight: bold; background: rgba(99,102,241,0.1); margin: 0.4rem 0; }\n' +
'  </style>\n' +
'</head>\n' +
'<body>\n' +
'  <div class="container">\n' +
'    <div class="card">\n' +
'      <h1>Text Compare Difference Report</h1>\n' +
'      <div class="stats">\n' +
'        <span class="badge similarity">' + simScore + '% Match</span>\n' +
'        <span class="badge added">+' + addCount + ' Added</span>\n' +
'        <span class="badge removed">-' + delCount + ' Removed</span>\n' +
'      </div>\n' +
'      <div class="diff-box">\n' +
formattedLinesHtml + '\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</body>\n' +
'</html>';

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'diff-report.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyPatch = () => {
    navigator.clipboard.writeText(patchString);
    setCopiedPatch(true);
    setTimeout(() => setCopiedPatch(false), 2000);
  };

  const handleCopyJsonReport = () => {
    const reportObj = {
      timestamp: new Date().toISOString(),
      stats,
      patch: patchString,
    };
    navigator.clipboard.writeText(JSON.stringify(reportObj, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className={`border rounded-2xl max-w-lg w-full p-6 shadow-2xl relative transition-colors ${
          isDark
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between border-b pb-4 mb-5 ${
            isDark ? 'border-slate-800' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Export Diff Results
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download patch files or copy report metadata
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content options */}
        <div className="space-y-3 mb-6">
          <button
            onClick={handleDownloadStandaloneApp}
            disabled={isDownloadingApp}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left group ${
              isDark
                ? 'bg-indigo-950/40 hover:bg-indigo-900/50 border-indigo-500/40'
                : 'bg-indigo-50/70 hover:bg-indigo-100/80 border-indigo-200'
            } ${isDownloadingApp ? 'opacity-70 cursor-wait' : ''}`}
          >
            <div className="flex items-center gap-3">
              <Laptop className="w-5 h-5 text-indigo-500" />
              <div>
                <div
                  className={`text-xs font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-300 ${
                    isDark ? 'text-indigo-200' : 'text-indigo-900'
                  }`}
                >
                  {isDownloadingApp ? 'Preparing Single .html Download...' : 'Download Standalone Offline App (100% Single .html)'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Full text compare application in 1 file. Double-click to run offline anywhere without internet!
                </div>
              </div>
            </div>
            <Download className={`w-4 h-4 text-indigo-500 transition-transform ${isDownloadingApp ? 'animate-bounce' : 'group-hover:scale-110'}`} />
          </button>

          <button
            onClick={handleDownloadPatch}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left group ${
              isDark
                ? 'bg-slate-800/80 hover:bg-slate-800 border-slate-700'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-indigo-500" />
              <div>
                <div
                  className={`text-xs font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-300 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Download Unified Patch (.patch)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Standard Git diff format readable by patch command
                </div>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
          </button>

          <button
            onClick={handleDownloadHtml}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left group ${
              isDark
                ? 'bg-slate-800/80 hover:bg-slate-800 border-slate-700'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-emerald-500" />
              <div>
                <div
                  className={`text-xs font-semibold group-hover:text-emerald-600 dark:group-hover:text-emerald-300 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Download HTML Report (.html)
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Standalone formatted HTML file ready for sharing
                </div>
              </div>
            </div>
            <Download className="w-4 h-4 text-slate-400 group-hover:text-emerald-500" />
          </button>

          <button
            onClick={handleCopyPatch}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left group ${
              isDark
                ? 'bg-slate-800/80 hover:bg-slate-800 border-slate-700'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Copy className="w-5 h-5 text-amber-500" />
              <div>
                <div
                  className={`text-xs font-semibold group-hover:text-amber-600 dark:group-hover:text-amber-300 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Copy Raw Patch String
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Copies unified patch text directly to clipboard
                </div>
              </div>
            </div>
            {copiedPatch ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4 text-slate-400 group-hover:text-amber-500" />
            )}
          </button>

          <button
            onClick={handleCopyJsonReport}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left group ${
              isDark
                ? 'bg-slate-800/80 hover:bg-slate-800 border-slate-700'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-teal-500" />
              <div>
                <div
                  className={`text-xs font-semibold group-hover:text-teal-600 dark:group-hover:text-teal-300 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Copy JSON Metadata Report
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Includes stats, similarity score, and patch data
                </div>
              </div>
            </div>
            {copiedJson ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4 text-slate-400 group-hover:text-teal-500" />
            )}
          </button>
        </div>

        {/* Patch Preview */}
        <div
          className={`p-3 rounded-xl border max-h-40 overflow-auto font-mono text-[11px] leading-normal ${
            isDark
              ? 'bg-slate-950 border-slate-800 text-slate-400'
              : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}
        >
          <pre>{patchString}</pre>
        </div>

        {/* Footer */}
        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
