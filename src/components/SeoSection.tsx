import React from 'react';
import {
  Braces,
  GitCompareArrows,
  LockKeyhole,
  Download,
  ArrowRightLeft,
  ListFilter,
  HelpCircle,
  Check,
  Wand2,
  GitPullRequest
} from 'lucide-react';
import { ThemeMode } from '../types';

interface SeoSectionProps {
  theme: ThemeMode;
}

export const SeoSection: React.FC<SeoSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const ink = isDark ? '#F2EFE9' : '#1D1C1A';
  const body = isDark ? '#C9C4BA' : '#4A4843';
  const muted = isDark ? '#A9A298' : '#5C5852';
  const rule = isDark ? 'rgba(242,239,233,.12)' : 'rgba(29,28,26,.11)';
  const seal = 'var(--a7s-seal-text)';

  const features = [
    {
      icon: Braces,
      title: 'JSON Compare & Formatter',
      body: 'Paste two JSON documents, pretty-print them with one click, and diff keys, values and array order side by side. Built for API payloads and config files.',
    },
    {
      icon: GitCompareArrows,
      title: 'Line, Word & Character Diff',
      body: 'Choose your granularity. Real-time highlights show exactly what changed in split or unified view, with synchronized scrolling and line numbers.',
    },
    {
      icon: LockKeyhole,
      title: '100% Client-Side & Private',
      body: 'Every comparison runs inside your browser. Your source code, tokens and data are never uploaded to a server — close the tab and nothing is stored.',
    },
    {
      icon: Download,
      title: 'Export Patches & Reports',
      body: 'Download a standard Git unified patch (.patch), save a styled HTML difference report, or copy structured JSON diff metadata for your pipeline.',
    },
  ];

  const steps = [
    {
      title: 'Paste or upload your text',
      body: 'Drop in two files or paste directly — plain text, JSON, JavaScript, TypeScript, Markdown, HTML or CSV. Or load a preset to explore the diff engine.',
    },
    {
      title: 'Format and tune the compare',
      body: 'Pretty-print JSON, sort lines, trim blanks. Toggle ignore whitespace / case, pick word or character granularity, switch split or unified view.',
    },
    {
      title: 'Review every change, then export',
      body: 'Jump between differences with Alt+N / Alt+P, search within the diff, and export a patch or report when you are done.',
    },
  ];

  const faqs = [
    {
      q: 'How do I compare two JSON files online?',
      a: 'Paste the first JSON into the left pane and the second into the right pane. Click “Format JSON” on each side to pretty-print them, then use the diff view to see added, removed and modified keys and values. Everything runs locally in your browser.',
    },
    {
      q: 'Is there a free JSON formatter built in?',
      a: 'Yes. The Format JSON button on each editor pane turns minified or messy JSON into a clean, indented structure instantly — no separate tool or account needed.',
    },
    {
      q: 'Can I compare text files, not just JSON?',
      a: 'Absolutely. The same engine compares plain text, code, Markdown and configuration files. Drag and drop files onto either pane, or paste text directly.',
    },
    {
      q: 'Is my data uploaded or stored anywhere?',
      a: 'No. All diff computation happens client-side with JavaScript. Nothing is sent to a server, logged, or retained after you close the page.',
    },
    {
      q: 'What can I export?',
      a: 'You can download a Git-compatible unified patch, a standalone HTML difference report, an offline copy of this tool, or copy the diff result as JSON.',
    },
    {
      q: 'Are keyboard shortcuts available?',
      a: 'Yes — Alt+N / Alt+P jump to the next or previous difference, Alt+S swaps the panes, Alt+E opens export, Alt+C clears both panes and Alt+H opens help.',
    },
  ];

  return (
    <section
      className="px-4 md:px-8 py-12 md:py-14 select-text"
      style={{ background: 'var(--a7s-paper)', color: body, borderTop: `1px solid ${rule}` }}
    >
      <div className="mx-auto max-w-[1220px] space-y-14 md:space-y-16">
        {/* Intro */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[2px] block" style={{ background: seal }} />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: muted }}>
              The tool, explained
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold" style={{ color: ink }}>
            One page for JSON diff, JSON formatting and text comparison
          </h2>
          <p className="mt-3 text-sm md:text-base leading-relaxed">
            Compare text online free, check <strong style={{ color: ink }}>JSON differences</strong>, and review code changes
            without installing anything. The diff engine highlights added, modified and removed content at line, word and
            character level — with a privacy-first, browser-only design.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <article
                key={f.title}
                className="rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
                style={{ border: `1px solid ${rule}`, background: 'var(--a7s-surface)', boxShadow: 'var(--a7s-shadow-sm)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'var(--a7s-seal-soft)', color: seal }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-[15px] font-semibold mb-1.5" style={{ color: ink }}>{f.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: muted }}>{f.body}</p>
              </article>
            );
          })}
        </div>

        {/* How-to */}
        <div className="rounded-2xl p-6 md:p-8" style={{ border: `1px solid ${rule}`, background: 'var(--a7s-surface)' }}>
          <div className="flex items-center gap-2.5 mb-6">
            <Wand2 className="w-5 h-5" style={{ color: seal }} />
            <h3 className="text-lg font-semibold" style={{ color: ink }}>How to compare JSON or text online (3 steps)</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="flex gap-4">
                <span
                  className="a7s-num w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-sm font-bold"
                  style={{ background: 'var(--a7s-ink)', color: 'var(--a7s-on-ink)' }}
                >
                  {i + 1}
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold" style={{ color: ink }}>{s.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: muted }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Use cases — keyword-rich editorial block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <GitPullRequest className="w-5 h-5" style={{ color: seal }} />
              <h3 className="text-lg font-semibold" style={{ color: ink }}>When you need a JSON diff</h3>
            </div>
            <ul className="space-y-2 text-sm" style={{ color: body }}>
              {[
                'Compare two API responses to find changed fields',
                'Check config drift between staging and production',
                'Verify a minified payload against its formatted version',
                'Review array reordering and nested object changes',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: seal }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <ArrowRightLeft className="w-5 h-5" style={{ color: seal }} />
              <h3 className="text-lg font-semibold" style={{ color: ink }}>Beyond JSON: text &amp; code compare</h3>
            </div>
            <ul className="space-y-2 text-sm" style={{ color: body }}>
              {[
                'Compare two text files or documentation versions',
                'Track changes in source code and Markdown',
                'Ignore whitespace or case when formatting differs',
                'Export a unified patch for Git-based workflows',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: seal }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <HelpCircle className="w-5 h-5" style={{ color: seal }} />
            <h3 className="text-lg font-semibold" style={{ color: ink }}>Frequently asked questions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
            {faqs.map((item) => (
              <details key={item.q} className="group py-3.5" style={{ borderBottom: `1px solid ${rule}` }}>
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-sm font-medium" style={{ color: ink }}>
                  {item.q}
                  <span className="text-lg leading-none transition-transform group-open:rotate-45" style={{ color: seal }}>+</span>
                </summary>
                <p className="mt-2 text-xs leading-relaxed pr-6" style={{ color: muted }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Colophon */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3" style={{ borderTop: `1px solid ${rule}` }}>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: muted }}>
            Text Compare · JSON formatter &amp; diff · Client-side only
          </p>
          <span className="font-serif italic text-sm" style={{ color: muted }}>Made for people who notice details.</span>
        </div>
      </div>
    </section>
  );
};
