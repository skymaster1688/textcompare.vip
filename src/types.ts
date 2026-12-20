export type DiffViewMode = 'split' | 'unified';

export type DiffGranularity = 'line' | 'word' | 'char';

export type ThemeMode = 'dark' | 'light';

export interface DiffOptions {
  ignoreWhitespace: boolean;
  ignoreCase: boolean;
  ignoreLineEndings: boolean;
  trimLines: boolean;
  showLineNumbers: boolean;
  syncScroll: boolean;
  wrapLines: boolean;
  onlyShowDifferences: boolean;
}

export interface DiffStats {
  additions: number;
  deletions: number;
  unchanged: number;
  totalLines: number;
  similarity: number; // 0 to 100%
  diffCount: number;
}

export interface Chunk {
  value: string;
  added?: boolean;
  removed?: boolean;
}

export interface AlignedLine {
  leftLineNum?: number;
  rightLineNum?: number;
  leftText: string;
  rightText: string;
  type: 'unchanged' | 'added' | 'removed' | 'modified';
  leftChunks?: Chunk[];
  rightChunks?: Chunk[];
  diffIndex?: number;
}

export interface UnifiedLine {
  leftLineNum?: number;
  rightLineNum?: number;
  text: string;
  type: 'unchanged' | 'added' | 'removed';
  chunks?: Chunk[];
  diffIndex?: number;
}

export interface SamplePreset {
  id: string;
  name: string;
  description: string;
  category: 'json' | 'code' | 'text' | 'markdown';
  left: string;
  right: string;
}
