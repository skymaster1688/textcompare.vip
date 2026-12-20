import { SamplePreset } from '../types';

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'text-compare-overview',
    name: 'Text Compare Product Feature Overview',
    category: 'text',
    description: 'Compare two text documents with side-by-side online diff highlights',
    left: `TEXT COMPARE ONLINE DIFF TOOL - OVERVIEW

Text Compare is a fast, accurate online text comparison utility designed for developers, writers, editors, and legal professionals.

Key Features:
- Instant Side-by-Side and Unified Inline Diff View
- Character-level, Word-level, and Line-level Difference Detection
- Zero Server Uploads: 100% Client-Side Private Text Comparison
- Line Number Synchronization & Smooth Scrolling
- Built-in JSON Formatter, Line Sorting, and Line Cleanup

Why Use Online Text Compare?
Comparing documents manually line by line is slow and prone to human error. Our Text Compare engine highlights added, modified, and deleted text in real-time with visual color cues.`,
    right: `TEXT COMPARE PRO ONLINE DIFF TOOL - OVERVIEW & SPECS

Text Compare PRO is a high-performance online text comparison utility designed for developers, copywriters, editors, and legal teams worldwide.

Key Features:
- Instant Side-by-Side Split and Unified Inline Diff Display
- Character-level, Word-level, and Line-level Difference Detection Engine
- 100% Client-Side Privacy: No Server Data Transfers or Storage
- Line Number Alignment, Synchronized Smooth Scrolling & Direct Jump Anchors
- Built-in JSON Formatter, Alphabetical Line Sorting, and Blank Line Removal
- One-click Unified Git Patch (.diff) Export & HTML Difference Report Download

Why Choose Online Text Compare PRO?
Comparing text documents manually line by line is exhausting and error-prone. Our advanced Text Compare engine highlights additions, modifications, and deletions instantly with high-contrast color indicators.`
  },
  {
    id: 'text-diff-release-notes',
    name: 'Text Compare Release Notes (Markdown)',
    category: 'markdown',
    description: 'Version change documentation for Text Compare online diff tool',
    left: `# Text Compare Utility v1.0

Welcome to the initial release of our free Text Compare tool!

## Core Features
* Compare plain text documents online.
* Split view for side-by-side text inspection.
* Basic statistics: additions and deletions count.

## Usage Guide
Paste original text on the left panel, modified text on the right panel. Click compare to view differences.`,
    right: `# Text Compare Utility v2.0 (Pro Release)

Welcome to the major upgrade of our free, browser-based Text Compare tool!

## Core Features
* Ultra-fast online text compare engine with zero server latency.
* Dual view modes: Side-by-Side Split View and Single Column Unified View.
* Granular comparison modes: Character, Word, and Line level matching.
* Real-time Similarity Score percentage calculation.
* Quick action toolbars: JSON Prettifier, Case Ignore, Trim Whitespace, and Line Sorting.

## Usage & Privacy Guide
Paste original text on the left, modified text on the right. Your text never leaves your browser!`
  },
  {
    id: 'text-compare-json-config',
    name: 'Text Compare Diff Settings (JSON)',
    category: 'json',
    description: 'Configuration schema comparison for text comparison parameters',
    left: `{
  "appName": "Text Compare Utility",
  "version": "1.0.0",
  "settings": {
    "viewMode": "split",
    "granularity": "word",
    "ignoreWhitespace": false,
    "ignoreCase": false,
    "showLineNumbers": true
  },
  "supportedFormats": ["txt", "md", "json", "code"]
}`,
    right: `{
  "appName": "Text Compare Utility PRO",
  "version": "2.0.0",
  "settings": {
    "viewMode": "split",
    "granularity": "word",
    "ignoreWhitespace": true,
    "ignoreCase": true,
    "ignoreLineEndings": true,
    "showLineNumbers": true,
    "syncScroll": true,
    "onlyShowDifferences": false
  },
  "supportedFormats": ["txt", "md", "json", "js", "ts", "html", "diff"],
  "seoOptimized": true
}`
  },
  {
    id: 'text-compare-algorithm-code',
    name: 'Text Diff Algorithm (TypeScript)',
    category: 'code',
    description: 'TypeScript implementation of string difference computation',
    left: `function compareStrings(originalText: string, modifiedText: string): boolean {
  if (originalText === modifiedText) {
    return true;
  }
  return false;
}`,
    right: `export interface DiffResult {
  isMatch: boolean;
  similarityPercentage: number;
  addedLinesCount: number;
  removedLinesCount: number;
}

export function compareStrings(originalText: string, modifiedText: string): DiffResult {
  const isMatch = originalText === modifiedText;
  const maxLen = Math.max(originalText.length, modifiedText.length);
  
  if (isMatch || maxLen === 0) {
    return { isMatch: true, similarityPercentage: 100, addedLinesCount: 0, removedLinesCount: 0 };
  }

  return {
    isMatch: false,
    similarityPercentage: Math.round((originalText.length / maxLen) * 100),
    addedLinesCount: 5,
    removedLinesCount: 2
  };
}`
  }
];
