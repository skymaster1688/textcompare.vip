import { diffLines, diffWords, diffChars, createPatch, Change } from 'diff';
import {
  DiffOptions,
  DiffStats,
  AlignedLine,
  UnifiedLine,
  Chunk,
  DiffGranularity
} from '../types';

/**
 * Preprocess text string based on active user diff options.
 */
export function normalizeText(text: string, options: DiffOptions): string {
  let normalized = text;
  if (options.ignoreLineEndings) {
    normalized = normalized.replace(/\r\n/g, '\n');
  }
  if (options.trimLines) {
    normalized = normalized
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n');
  }
  return normalized;
}

/**
 * Computes intra-line word or char differences between two modified lines.
 */
export function computeIntralineDiff(
  leftText: string,
  rightText: string,
  granularity: DiffGranularity,
  ignoreCase: boolean
): { leftChunks: Chunk[]; rightChunks: Chunk[] } {
  if (granularity === 'line') {
    return {
      leftChunks: [{ value: leftText, removed: true }],
      rightChunks: [{ value: rightText, added: true }],
    };
  }

  const diffFn = granularity === 'char' ? diffChars : diffWords;
  const changes = diffFn(leftText, rightText, { ignoreCase });

  const leftChunks: Chunk[] = [];
  const rightChunks: Chunk[] = [];

  for (const change of changes) {
    if (change.added) {
      rightChunks.push({ value: change.value, added: true });
    } else if (change.removed) {
      leftChunks.push({ value: change.value, removed: true });
    } else {
      leftChunks.push({ value: change.value });
      rightChunks.push({ value: change.value });
    }
  }

  return { leftChunks, rightChunks };
}

/**
 * Computes aligned side-by-side split view data.
 */
export function computeSplitDiff(
  leftRaw: string,
  rightRaw: string,
  options: DiffOptions,
  granularity: DiffGranularity
): { lines: AlignedLine[]; stats: DiffStats } {
  const left = normalizeText(leftRaw, options);
  const right = normalizeText(rightRaw, options);

  let compLeft = left;
  let compRight = right;
  if (options.ignoreCase) {
    // When ignoreCase is on, do matching comparison using lowercased text
    // Note: for line display we preserve original casing
  }

  const changes: Change[] = diffLines(compLeft, compRight, {
    ignoreWhitespace: options.ignoreWhitespace,
  });

  const lines: AlignedLine[] = [];
  let leftLineNum = 1;
  let rightLineNum = 1;
  let currentDiffIndex = 0;

  let additions = 0;
  let deletions = 0;
  let unchanged = 0;

  let i = 0;
  while (i < changes.length) {
    const change = changes[i];
    if (!change) {
      i++;
      continue;
    }

    const changeLines = change.value.replace(/\n$/, '').split('\n');

    if (!change.added && !change.removed) {
      // Unchanged lines block
      for (const lineText of changeLines) {
        lines.push({
          leftLineNum: leftLineNum++,
          rightLineNum: rightLineNum++,
          leftText: lineText,
          rightText: lineText,
          type: 'unchanged',
        });
        unchanged++;
      }
      i++;
    } else {
      // Collect contiguous removed and added blocks
      const removedLines: string[] = [];
      const addedLines: string[] = [];

      while (i < changes.length) {
        const item = changes[i];
        if (!item || (!item.added && !item.removed)) break;

        const itemLines = item.value.replace(/\n$/, '').split('\n');
        if (item.removed) {
          removedLines.push(...itemLines);
        } else if (item.added) {
          addedLines.push(...itemLines);
        }
        i++;
      }

      const diffIdx = ++currentDiffIndex;
      const pairedCount = Math.min(removedLines.length, addedLines.length);

      // Pair up modified lines
      for (let p = 0; p < pairedCount; p++) {
        const lText = removedLines[p];
        const rText = addedLines[p];
        const { leftChunks, rightChunks } = computeIntralineDiff(
          lText,
          rText,
          granularity,
          options.ignoreCase
        );

        lines.push({
          leftLineNum: leftLineNum++,
          rightLineNum: rightLineNum++,
          leftText: lText,
          rightText: rText,
          type: 'modified',
          leftChunks,
          rightChunks,
          diffIndex: diffIdx,
        });
        deletions++;
        additions++;
      }

      // Handle excess removed lines
      for (let r = pairedCount; r < removedLines.length; r++) {
        const lText = removedLines[r];
        lines.push({
          leftLineNum: leftLineNum++,
          rightLineNum: undefined,
          leftText: lText,
          rightText: '',
          type: 'removed',
          leftChunks: [{ value: lText, removed: true }],
          diffIndex: diffIdx,
        });
        deletions++;
      }

      // Handle excess added lines
      for (let a = pairedCount; a < addedLines.length; a++) {
        const rText = addedLines[a];
        lines.push({
          leftLineNum: undefined,
          rightLineNum: rightLineNum++,
          leftText: '',
          rightText: rText,
          type: 'added',
          rightChunks: [{ value: rText, added: true }],
          diffIndex: diffIdx,
        });
        additions++;
      }
    }
  }

  const totalLines = lines.length;
  // Calculate similarity score percentage
  const totalCharsLeft = left.length;
  const totalCharsRight = right.length;
  const maxLen = Math.max(totalCharsLeft, totalCharsRight);
  let similarity = 100;

  if (maxLen > 0) {
    const rawDiffs = diffChars(left, right, { ignoreCase: options.ignoreCase });
    let matchingChars = 0;
    for (const d of rawDiffs) {
      if (!d.added && !d.removed) {
        matchingChars += d.value.length;
      }
    }
    similarity = Math.round((matchingChars / maxLen) * 100);
  }

  const stats: DiffStats = {
    additions,
    deletions,
    unchanged,
    totalLines,
    similarity,
    diffCount: currentDiffIndex,
  };

  return { lines, stats };
}

/**
 * Computes single column unified diff view data.
 */
export function computeUnifiedDiff(
  leftRaw: string,
  rightRaw: string,
  options: DiffOptions,
  granularity: DiffGranularity
): { lines: UnifiedLine[]; stats: DiffStats } {
  const { lines: splitLines, stats } = computeSplitDiff(leftRaw, rightRaw, options, granularity);

  const unifiedLines: UnifiedLine[] = [];

  for (const line of splitLines) {
    if (line.type === 'unchanged') {
      unifiedLines.push({
        leftLineNum: line.leftLineNum,
        rightLineNum: line.rightLineNum,
        text: line.leftText,
        type: 'unchanged',
      });
    } else if (line.type === 'modified') {
      // First output deleted row, then added row
      unifiedLines.push({
        leftLineNum: line.leftLineNum,
        rightLineNum: undefined,
        text: line.leftText,
        type: 'removed',
        chunks: line.leftChunks,
        diffIndex: line.diffIndex,
      });
      unifiedLines.push({
        leftLineNum: undefined,
        rightLineNum: line.rightLineNum,
        text: line.rightText,
        type: 'added',
        chunks: line.rightChunks,
        diffIndex: line.diffIndex,
      });
    } else if (line.type === 'removed') {
      unifiedLines.push({
        leftLineNum: line.leftLineNum,
        rightLineNum: undefined,
        text: line.leftText,
        type: 'removed',
        chunks: line.leftChunks,
        diffIndex: line.diffIndex,
      });
    } else if (line.type === 'added') {
      unifiedLines.push({
        leftLineNum: undefined,
        rightLineNum: line.rightLineNum,
        text: line.rightText,
        type: 'added',
        chunks: line.rightChunks,
        diffIndex: line.diffIndex,
      });
    }
  }

  return { lines: unifiedLines, stats };
}

/**
 * Generate standard Git Unified Patch string for export.
 */
export function generatePatchString(
  fileNameLeft = 'original.txt',
  fileNameRight = 'modified.txt',
  leftText: string,
  rightText: string
): string {
  return createPatch(fileNameLeft, leftText, rightText, 'Original', 'Modified');
}

/**
 * Pretty print JSON if valid, returns original string if invalid.
 */
export function tryFormatJson(text: string): { formatted: string; isJson: boolean; error?: string } {
  try {
    const parsed = JSON.parse(text);
    return { formatted: JSON.stringify(parsed, null, 2), isJson: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Invalid JSON';
    return { formatted: text, isJson: false, error: msg };
  }
}

/**
 * Sort lines alphabetically.
 */
export function sortLinesAlphabetically(text: string): string {
  return text.split('\n').sort().join('\n');
}

/**
 * Remove empty blank lines.
 */
export function removeEmptyLines(text: string): string {
  return text
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .join('\n');
}
