// Generates a complete, zero-dependency, self-contained single .html file
// containing all HTML, CSS, and JS for offline text comparison with rich modern UI.

export function generateOfflineHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Text Compare - Standalone Offline App</title>
  <style>
    :root {
      --bg: #090d16;
      --card-bg: #111827;
      --header-bg: #0d1322;
      --border: #1f2937;
      --border-accent: #374151;
      --text: #f3f4f6;
      --text-muted: #9ca3af;
      --accent: #6366f1;
      --accent-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      --accent-hover: #4f46e5;
      --add-bg: rgba(16, 185, 129, 0.16);
      --add-text: #34d399;
      --add-word: rgba(16, 185, 129, 0.38);
      --del-bg: rgba(244, 63, 94, 0.16);
      --del-text: #f87171;
      --del-word: rgba(244, 63, 94, 0.38);
      --gutter-bg: #0d1322;
      --code-bg: #040711;
      --input-bg: #0b0f19;
      --shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5);
    }

    [data-theme="light"] {
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --header-bg: #ffffff;
      --border: #e2e8f0;
      --border-accent: #cbd5e1;
      --text: #0f172a;
      --text-muted: #64748b;
      --accent: #4f46e5;
      --accent-gradient: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      --accent-hover: #4338ca;
      --add-bg: #ecfdf5;
      --add-text: #047857;
      --add-word: #a7f3d0;
      --del-bg: #fff1f2;
      --del-text: #b91c1c;
      --del-word: #fecdd3;
      --gutter-bg: #f1f5f9;
      --code-bg: #ffffff;
      --input-bg: #f8fafc;
      --shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.04);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
    }

    /* Header */
    header {
      background: var(--header-bg);
      border-bottom: 1px solid var(--border);
      padding: 0.75rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
      box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1);
      z-index: 10;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: -0.02em;
      color: var(--text);
    }
    .brand-badge {
      font-size: 0.65rem;
      padding: 0.15rem 0.45rem;
      border-radius: 9999px;
      background: var(--accent-gradient);
      color: #ffffff;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .brand-icon { width: 22px; height: 22px; fill: none; stroke: var(--accent); stroke-width: 2.2; }
    .header-actions { display: flex; items: center; gap: 0.5rem; flex-wrap: wrap; }

    /* Controls Bar */
    .controls {
      background: var(--card-bg);
      border-bottom: 1px solid var(--border);
      padding: 0.55rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
      font-size: 0.85rem;
    }
    .control-group { display: flex; items: center; gap: 0.75rem; flex-wrap: wrap; }
    
    .btn-group {
      display: inline-flex;
      background: var(--input-bg);
      padding: 2px;
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .btn-group button {
      background: transparent;
      border: none;
      color: var(--text-muted);
      padding: 0.3rem 0.75rem;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      border-radius: 6px;
      transition: all 0.15s ease;
    }
    .btn-group button.active {
      background: var(--accent-gradient);
      color: #ffffff;
      box-shadow: 0 2px 6px rgba(99, 102, 241, 0.3);
    }

    .btn {
      background: var(--card-bg);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 0.35rem 0.75rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      transition: all 0.15s ease;
    }
    .btn:hover { border-color: var(--accent); color: var(--accent); }
    .btn-primary {
      background: var(--accent-gradient);
      border-color: transparent;
      color: #ffffff;
      box-shadow: 0 2px 8px rgba(99, 102, 241, 0.35);
    }
    .btn-primary:hover { opacity: 0.95; transform: translateY(-1px); }

    select {
      background: var(--input-bg);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 0.35rem 0.75rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 500;
      outline: none;
      cursor: pointer;
    }
    select:hover { border-color: var(--border-accent); }

    .toggle-label {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      cursor: pointer;
      user-select: none;
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 500;
    }
    .toggle-label input { accent-color: var(--accent); cursor: pointer; }

    /* Stats Bar */
    .stats-bar {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.8rem;
    }
    .pill {
      padding: 0.25rem 0.7rem;
      border-radius: 9999px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }
    .pill-match { background: rgba(99,102,241,0.15); color: #818cf8; border: 1px solid rgba(99,102,241,0.3); }
    .pill-add { background: var(--add-bg); color: var(--add-text); border: 1px solid rgba(16,185,129,0.3); }
    .pill-del { background: var(--del-bg); color: var(--del-text); border: 1px solid rgba(244,63,94,0.3); }

    /* Main Workspace */
    main { flex: 1; display: flex; flex-direction: column; overflow: hidden; position: relative; width: 100%; height: 100%; }
    .workspace-split {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .panel {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 100%;
      width: 100%;
      min-width: 0;
      position: relative;
      border-right: 1px solid var(--border);
    }
    .panel:last-child { border-right: none; }
    
    .panel-header {
      background: var(--header-bg);
      border-bottom: 1px solid var(--border);
      padding: 0.45rem 0.85rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      flex-shrink: 0;
    }
    .panel-actions { display: flex; gap: 0.35rem; }
    .panel-btn {
      background: var(--card-bg);
      border: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.25rem 0.5rem;
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .panel-btn:hover { border-color: var(--accent); color: var(--text); }

    textarea {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      background: var(--input-bg);
      color: var(--text);
      border: none;
      padding: 1.25rem;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.83rem;
      line-height: 1.6;
      resize: none;
      outline: none;
    }

    /* Diff Viewer */
    .diff-container {
      flex: 1;
      overflow: auto;
      background: var(--code-bg);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.83rem;
      line-height: 1.6;
    }

    .diff-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .diff-row { width: 100%; border-bottom: 1px solid rgba(255,255,255,0.02); }
    .diff-cell {
      padding: 0.2rem 0.6rem;
      white-space: pre-wrap;
      word-break: break-all;
      vertical-align: top;
    }
    .diff-num {
      width: 50px;
      min-width: 50px;
      padding: 0.2rem 0.5rem;
      text-align: right;
      color: var(--text-muted);
      background: var(--gutter-bg);
      user-select: none;
      border-right: 1px solid var(--border);
      font-size: 0.75rem;
      font-weight: 600;
      opacity: 0.8;
    }

    .line-add { background: var(--add-bg); color: var(--add-text); }
    .line-del { background: var(--del-bg); color: var(--del-text); }
    .line-equal { color: var(--text); }
    .word-add { background: var(--add-word); border-radius: 3px; padding: 1px 2px; }
    .word-del { background: var(--del-word); border-radius: 3px; padding: 1px 2px; text-decoration: line-through; }

    .diff-unified .diff-cell { width: 100%; }

    /* Footer */
    footer {
      background: var(--header-bg);
      border-top: 1px solid var(--border);
      padding: 0.45rem 1.25rem;
      font-size: 0.75rem;
      color: var(--text-muted);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 500;
    }

    .empty-state {
      padding: 3rem;
      text-align: center;
      color: var(--text-muted);
    }
  </style>
</head>
<body data-theme="dark">

  <!-- Header -->
  <header>
    <div class="brand">
      <svg class="brand-icon" viewBox="0 0 24 24"><path d="M16 3h5v5M4 21h16M21 3l-7.5 7.5M3 16l5-5"/></svg>
      Text Compare
      <span class="brand-badge">Offline Single File</span>
    </div>
    <div class="header-actions">
      <select id="presetSelect" onchange="loadPreset(this.value)">
        <option value="">📁 Load Sample Preset...</option>
        <option value="overview">Product Overview Text</option>
        <option value="markdown">Markdown Release Notes</option>
        <option value="json">JSON Configuration Schema</option>
        <option value="code">TypeScript Diff Function</option>
      </select>
      <button class="btn" onclick="swapTexts()">⇄ Swap</button>
      <button class="btn" onclick="clearTexts()">✕ Clear</button>
      <button class="btn btn-primary" id="modeBtn" onclick="toggleEditMode()">🔍 View Diff</button>
      <button class="btn" onclick="toggleTheme()">☀️/🌙</button>
    </div>
  </header>

  <!-- Controls Bar -->
  <div class="controls">
    <div class="control-group">
      <div class="btn-group">
        <button id="viewSplitBtn" class="active" onclick="setViewMode('split')">Split View</button>
        <button id="viewUnifiedBtn" onclick="setViewMode('unified')">Unified View</button>
      </div>

      <div class="btn-group">
        <button id="granWordBtn" class="active" onclick="setGranularity('word')">Word Diff</button>
        <button id="granLineBtn" onclick="setGranularity('line')">Line Diff</button>
      </div>

      <label class="toggle-label"><input type="checkbox" id="optWs" onchange="render()"> Ignore Whitespace</label>
      <label class="toggle-label"><input type="checkbox" id="optCase" onchange="render()"> Ignore Case</label>
    </div>

    <div class="stats-bar">
      <span class="pill pill-match" id="statMatch">100% Match</span>
      <span class="pill pill-add" id="statAdd">+0</span>
      <span class="pill pill-del" id="statDel">-0</span>
    </div>
  </div>

  <!-- Main View -->
  <main id="mainContainer">
    <!-- Editor Mode -->
    <div id="editorWorkspace" class="workspace-split" style="display:grid;">
      <div class="panel">
        <div class="panel-header">
          <span>Original Text (Left)</span>
          <div class="panel-actions">
            <button class="panel-btn" onclick="formatJson('left')">Format JSON</button>
            <button class="panel-btn" onclick="sortLines('left')">Sort A-Z</button>
            <button class="panel-btn" onclick="cleanEmpty('left')">Trim Empty</button>
          </div>
        </div>
        <textarea id="leftInput" placeholder="Paste original text here..." oninput="render()"></textarea>
      </div>

      <div class="panel">
        <div class="panel-header">
          <span>Modified Text (Right)</span>
          <div class="panel-actions">
            <button class="panel-btn" onclick="formatJson('right')">Format JSON</button>
            <button class="panel-btn" onclick="sortLines('right')">Sort A-Z</button>
            <button class="panel-btn" onclick="cleanEmpty('right')">Trim Empty</button>
          </div>
        </div>
        <textarea id="rightInput" placeholder="Paste modified text here..." oninput="render()"></textarea>
      </div>
    </div>

    <!-- Diff Render Mode -->
    <div id="diffWorkspace" class="diff-container" style="display:none;">
      <div id="diffContent"></div>
    </div>
  </main>

  <!-- Footer -->
  <footer>
    <span>🔒 100% Client-Side Private Offline Tool</span>
    <span>Zero Server Dependencies • Single File HTML</span>
  </footer>

  <script>
    // Initial Sample Data
    const PRESETS = {
      overview: {
        left: "TEXT COMPARE ONLINE DIFF TOOL - OVERVIEW\\n\\nText Compare is a fast, accurate text comparison utility.\\nKey Features:\\n- Instant Side-by-Side Diff View\\n- Character & Word Level Detection\\n- 100% Client-Side Privacy",
        right: "TEXT COMPARE PRO ONLINE DIFF TOOL - OVERVIEW & SPECS\\n\\nText Compare PRO is a high-performance online text comparison utility.\\nKey Features:\\n- Instant Side-by-Side Split and Unified Inline Diff View\\n- Character, Word, and Line Level Detection Engine\\n- 100% Client-Side Privacy: No Server Transfers"
      },
      markdown: {
        left: "# Text Compare v1.0\\n\\n## Core Features\\n* Compare plain text online.\\n* Split view inspection.",
        right: "# Text Compare v2.0 Pro\\n\\n## Core Features\\n* Ultra-fast text compare engine.\\n* Dual view modes: Split and Unified.\\n* Granular comparison: Word & Line level."
      },
      json: {
        left: "{\\n  \\"appName\\": \\"Text Compare\\",\\n  \\"version\\": \\"1.0.0\\",\\n  \\"ignoreCase\\": false\\n}",
        right: "{\\n  \\"appName\\": \\"Text Compare PRO\\",\\n  \\"version\\": \\"2.0.0\\",\\n  \\"ignoreCase\\": true,\\n  \\"ignoreWhitespace\\": true\\n}"
      },
      code: {
        left: "function compare(a, b) {\\n  return a === b;\\n}",
        right: "function compare(a, b, options = {}) {\\n  if (options.ignoreCase) {\\n    return a.toLowerCase() === b.toLowerCase();\\n  }\\n  return a === b;\\n}"
      }
    };

    let state = {
      isEditing: true,
      viewMode: 'split',
      granularity: 'word',
      theme: 'dark'
    };

    // DOM Elements
    const leftInput = document.getElementById('leftInput');
    const rightInput = document.getElementById('rightInput');
    const editorWorkspace = document.getElementById('editorWorkspace');
    const diffWorkspace = document.getElementById('diffWorkspace');
    const diffContent = document.getElementById('diffContent');
    const modeBtn = document.getElementById('modeBtn');

    // Populate initial text
    leftInput.value = PRESETS.overview.left;
    rightInput.value = PRESETS.overview.right;

    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', state.theme);
    }

    function setViewMode(mode) {
      state.viewMode = mode;
      document.getElementById('viewSplitBtn').className = mode === 'split' ? 'active' : '';
      document.getElementById('viewUnifiedBtn').className = mode === 'unified' ? 'active' : '';
      render();
    }

    function setGranularity(gran) {
      state.granularity = gran;
      document.getElementById('granWordBtn').className = gran === 'word' ? 'active' : '';
      document.getElementById('granLineBtn').className = gran === 'line' ? 'active' : '';
      render();
    }

    function toggleEditMode() {
      state.isEditing = !state.isEditing;
      if (state.isEditing) {
        editorWorkspace.style.display = 'grid';
        diffWorkspace.style.display = 'none';
        modeBtn.innerText = '🔍 View Diff';
      } else {
        editorWorkspace.style.display = 'none';
        diffWorkspace.style.display = 'block';
        modeBtn.innerText = '✍ Edit Text';
      }
      render();
    }

    function swapTexts() {
      const tmp = leftInput.value;
      leftInput.value = rightInput.value;
      rightInput.value = tmp;
      render();
    }

    function clearTexts() {
      leftInput.value = '';
      rightInput.value = '';
      render();
    }

    function loadPreset(key) {
      if (PRESETS[key]) {
        leftInput.value = PRESETS[key].left;
        rightInput.value = PRESETS[key].right;
        render();
      }
    }

    function formatJson(side) {
      const target = side === 'left' ? leftInput : rightInput;
      try {
        const obj = JSON.parse(target.value);
        target.value = JSON.stringify(obj, null, 2);
        render();
      } catch (e) {
        alert('Invalid JSON in ' + side + ' panel');
      }
    }

    function sortLines(side) {
      const target = side === 'left' ? leftInput : rightInput;
      target.value = target.value.split('\\n').sort().join('\\n');
      render();
    }

    function cleanEmpty(side) {
      const target = side === 'left' ? leftInput : rightInput;
      target.value = target.value.split('\\n').filter(l => l.trim() !== '').join('\\n');
      render();
    }

    // Escape HTML
    function escHtml(str) {
      return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // Line Diff Computation (LCS)
    function computeDiff(leftStr, rightStr) {
      const leftLines = leftStr.split('\\n');
      const rightLines = rightStr.split('\\n');
      const ignoreWs = document.getElementById('optWs').checked;
      const ignoreCase = document.getElementById('optCase').checked;

      function norm(s) {
        let r = s || '';
        if (ignoreWs) r = r.replace(/\\s+/g, ' ').trim();
        if (ignoreCase) r = r.toLowerCase();
        return r;
      }

      const N = leftLines.length;
      const M = rightLines.length;
      const dp = Array.from({ length: N + 1 }, () => new Int32Array(M + 1));

      for (let i = 1; i <= N; i++) {
        for (let j = 1; j <= M; j++) {
          if (norm(leftLines[i - 1]) === norm(rightLines[j - 1])) {
            dp[i][j] = dp[i - 1][j - 1] + 1;
          } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
          }
        }
      }

      let i = N, j = M;
      const result = [];
      let adds = 0, dels = 0;

      while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && norm(leftLines[i - 1]) === norm(rightLines[j - 1])) {
          result.unshift({ type: 'equal', left: leftLines[i - 1], right: rightLines[j - 1], lNum: i, rNum: j });
          i--; j--;
        } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
          result.unshift({ type: 'add', line: rightLines[j - 1], rNum: j });
          adds++;
          j--;
        } else {
          result.unshift({ type: 'del', line: leftLines[i - 1], lNum: i });
          dels++;
          i--;
        }
      }

      const total = N + M;
      const matches = dp[N][M] * 2;
      const similarity = total === 0 ? 100 : Math.round((matches / total) * 100);

      return { rows: result, adds, dels, similarity };
    }

    // Word Diff for highlighting inline changes
    function highlightWords(oldStr, newStr) {
      const oldW = (oldStr || '').split(/(\\s+|[^\\w\\s]+)/).filter(Boolean);
      const newW = (newStr || '').split(/(\\s+|[^\\w\\s]+)/).filter(Boolean);

      const N = oldW.length, M = newW.length;
      const dp = Array.from({ length: N + 1 }, () => new Int32Array(M + 1));

      for (let i = 1; i <= N; i++) {
        for (let j = 1; j <= M; j++) {
          if (oldW[i - 1] === newW[j - 1]) {
            dp[i][j] = dp[i - 1][j - 1] + 1;
          } else {
            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
          }
        }
      }

      let i = N, j = M;
      const oldRes = [], newRes = [];

      while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && oldW[i - 1] === newW[j - 1]) {
          oldRes.unshift(escHtml(oldW[i - 1]));
          newRes.unshift(escHtml(newW[j - 1]));
          i--; j--;
        } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
          newRes.unshift('<span class="word-add">' + escHtml(newW[j - 1]) + '</span>');
          j--;
        } else {
          oldRes.unshift('<span class="word-del">' + escHtml(oldW[i - 1]) + '</span>');
          i--;
        }
      }

      return { oldHtml: oldRes.join(''), newHtml: newRes.join('') };
    }

    function render() {
      const diffData = computeDiff(leftInput.value, rightInput.value);

      document.getElementById('statMatch').innerText = diffData.similarity + '% Match';
      document.getElementById('statAdd').innerText = '+' + diffData.adds;
      document.getElementById('statDel').innerText = '-' + diffData.dels;

      let html = '';
      if (state.viewMode === 'split') {
        html += '<table class="diff-table"><tbody>';
        for (let idx = 0; idx < diffData.rows.length; idx++) {
          const item = diffData.rows[idx];
          if (item.type === 'equal') {
            html += \`<tr class="diff-row">
              <td class="diff-num">\${item.lNum}</td>
              <td class="diff-cell line-equal">\${escHtml(item.left)}</td>
              <td class="diff-num">\${item.rNum}</td>
              <td class="diff-cell line-equal">\${escHtml(item.right)}</td>
            </tr>\`;
          } else if (item.type === 'del') {
            const next = diffData.rows[idx + 1];
            if (next && next.type === 'add' && state.granularity === 'word') {
              const hl = highlightWords(item.line, next.line);
              html += \`<tr class="diff-row">
                <td class="diff-num">\${item.lNum}</td>
                <td class="diff-cell line-del">\${hl.oldHtml}</td>
                <td class="diff-num">\${next.rNum}</td>
                <td class="diff-cell line-add">\${hl.newHtml}</td>
              </tr>\`;
              idx++; // Skip next
            } else {
              html += \`<tr class="diff-row">
                <td class="diff-num">\${item.lNum}</td>
                <td class="diff-cell line-del">\${escHtml(item.line)}</td>
                <td class="diff-num"></td>
                <td class="diff-cell"></td>
              </tr>\`;
            }
          } else if (item.type === 'add') {
            html += \`<tr class="diff-row">
              <td class="diff-num"></td>
              <td class="diff-cell"></td>
              <td class="diff-num">\${item.rNum}</td>
              <td class="diff-cell line-add">\${escHtml(item.line)}</td>
            </tr>\`;
          }
        }
        html += '</tbody></table>';
      } else {
        // Unified View
        html += '<table class="diff-table diff-unified"><tbody>';
        diffData.rows.forEach(item => {
          if (item.type === 'equal') {
            html += \`<tr class="diff-row">
              <td class="diff-num">\${item.lNum}</td>
              <td class="diff-num">\${item.rNum}</td>
              <td class="diff-cell line-equal">\${escHtml(item.left)}</td>
            </tr>\`;
          } else if (item.type === 'del') {
            html += \`<tr class="diff-row">
              <td class="diff-num">\${item.lNum}</td>
              <td class="diff-num"></td>
              <td class="diff-cell line-del">- \${escHtml(item.line)}</td>
            </tr>\`;
          } else if (item.type === 'add') {
            html += \`<tr class="diff-row">
              <td class="diff-num"></td>
              <td class="diff-num">\${item.rNum}</td>
              <td class="diff-cell line-add">+ \${escHtml(item.line)}</td>
            </tr>\`;
          }
        });
        html += '</tbody></table>';
      }

      diffContent.innerHTML = html;
    }

    // First render
    render();
  </script>
</body>
</html>`;
}
