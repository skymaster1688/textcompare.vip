import React from 'react';
import { ArrowDown, Braces, GitCompareArrows, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeroProps {
  theme: ThemeMode;
  onTryJson: () => void;
  onScrollToWorkspace: () => void;
}

/** Editorial masthead — positions the product around JSON Compare / JSON Formatter. */
export const Hero: React.FC<HeroProps> = ({ theme, onTryJson, onScrollToWorkspace }) => {
  const ink = theme === 'dark' ? '#F2EFE9' : '#1D1C1A';
  const muted = theme === 'dark' ? '#A9A298' : '#5C5852';
  const rule = theme === 'dark' ? 'rgba(242,239,233,.12)' : 'rgba(29,28,26,.11)';

  return (
    <section
      className="relative overflow-hidden px-4 md:px-8 pt-5 pb-5 md:pt-7 md:pb-6"
      style={{ background: 'var(--a7s-paper)', borderBottom: `1px solid ${rule}` }}
    >
      {/* faint hairline grid — editorial texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(${rule} 1px, transparent 1px), linear-gradient(90deg, ${rule} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to bottom, black, transparent 75%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-[1220px]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
          {/* Left: editorial headline */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase"
                style={{ background: 'var(--a7s-seal-soft)', color: 'var(--a7s-seal-text)', border: '1px solid var(--a7s-seal-line)' }}
              >
                <Sparkles className="w-3 h-3" />
                Free · Private · Instant
              </span>
              <span className="text-[11px] font-mono uppercase tracking-widest" style={{ color: muted }}>
                Browser-only diff engine
              </span>
            </div>

            <h1 className="a7s-hero-title" style={{ color: ink }}>
              Compare JSON online.
              <br />
              <span style={{ color: 'var(--a7s-seal-text)' }}>See every</span> difference.
            </h1>

            <p className="mt-3 text-sm md:text-[15px] leading-relaxed max-w-xl" style={{ color: muted }}>
              A fast <strong style={{ color: ink }}>JSON compare</strong> and <strong style={{ color: ink }}>JSON formatter</strong> in one page.
              Paste two objects, format them instantly, and spot added, removed or changed values line by line —
              nothing ever leaves your browser.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={onScrollToWorkspace}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{ background: 'var(--a7s-ink)', color: 'var(--a7s-on-ink)', boxShadow: 'var(--a7s-shadow-sm)' }}
              >
                <GitCompareArrows className="w-4 h-4" />
                Start comparing
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
              <button
                onClick={onTryJson
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
                style={{ border: '1px solid var(--a7s-hairline-strong)', color: ink, background: 'var(--a7s-surface)' }}
              >
                <Braces className="w-4 h-4" style={{ color: 'var(--a7s-seal-text)' }} />
                Load JSON example
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium" style={{ color: muted }}>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> No uploads, no tracking</span>
              <span className="inline-flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> Line, word &amp; char level</span>
              <span className="inline-flex items-center gap-1.5"><GitCompareArrows className="w-3.5 h-3.5" /> Split &amp; unified view</span>
            </div>
          </div>

          {/* Right: editorial specimen card — a JSON diff teaser */}
          <div className="w-full lg:w-[320px] shrink-0">
            <div
              className="rounded-2xl p-1"
              style={{ border: '1px solid var(--a7s-hairline)', background: 'var(--a7s-surface)', boxShadow: 'var(--a7s-shadow)' }}
            >
              <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: `1px solid ${rule}` }}>
                <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: muted }}>config.json · diff</span>
                <span className="flex gap-1">
                  <i className="w-1.5 h-1.5 rounded-full block" style={{ background: 'var(--a7s-seal)' }} />
                  <i className="w-1.5 h-1.5 rounded-full block" style={{ background: rule }} />
                  <i className="w-1.5 h-1.5 rounded-full block" style={{ background: rule }} />
                </span>
              </div>
              <pre className="p-3 font-mono text-[10px] leading-[1.65] overflow-hidden">
                <code>
                  <span style={{ color: muted }}>{'{'}</span>{'\n'}
                  <span style={{ color: muted }}>{'  '}</span><span style={{ color: ink }}>"format"</span><span style={{ color: muted }}>: </span><span style={{ color: ink }}>"json"</span><span style={{ color: muted }}>,</span>{'\n'}
                  <span style={{ color: '#B91C1C', background: 'rgba(244,63,94,.12)' }}>{'  "ignoreCase": false,'}</span>{'\n'}
                  <span style={{ color: '#047857', background: 'rgba(16,185,129,.12)' }}>{'  "ignoreCase": true,'}</span>{'\n'}
                  <span style={{ color: muted }}>{'  '}</span><span style={{ color: ink }}>"granularity"</span><span style={{ color: muted }}>: </span><span style={{ color: ink }}>"word"</span>{'\n'}
                  <span style={{ color: muted }}>{'}'}</span>
                </code>
              </pre>
            </div>
            <p className="mt-1.5 text-center font-mono text-[10px] uppercase tracking-widest" style={{ color: muted }}>
              3 changes · 96% match
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
