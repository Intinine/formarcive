import { useState } from 'react';
import { ArrowLeftRight, Check, Copy, Type } from 'lucide-react';
import {
  buildCombinedLinkTag,
  buildFontFamilyCss,
  getFontById,
  PAIRINGS,
} from '../data/fonts';
import { FontItem } from '../types/font';

interface PairingsViewProps {
  appliedFontId: string | null;
  onApplyToWebsite: (font: FontItem) => void;
  onOpenSpecimen: (font: FontItem) => void;
  onNotify: (msg: string) => void;
}

export function PairingsView({
  appliedFontId,
  onApplyToWebsite,
  onOpenSpecimen,
  onNotify,
}: PairingsViewProps) {
  const [swapped, setSwapped] = useState<Record<string, boolean>>({});

  const copyPairImports = async (heading: FontItem, body: FontItem) => {
    const snippet = `${buildCombinedLinkTag([heading, body])}\n\n/* Heading */\nfont-family: ${buildFontFamilyCss(heading)};\n/* Body */\nfont-family: ${buildFontFamilyCss(body)};`;
    try {
      await navigator.clipboard.writeText(snippet);
      onNotify(`Copied CSS for ${heading.name} + ${body.name}`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-9 sm:px-6 lg:px-10 lg:py-11">
      <div className="mb-8 flex flex-wrap items-baseline gap-x-3.5 gap-y-1 border-b pb-6" style={{ borderColor: 'var(--border)' }}>
        <h1 className="text-[clamp(2.1rem,4.2vw,3.25rem)] font-bold leading-[1.03] tracking-[-0.03em]">
          Pairings
        </h1>
        <span
          className="text-[clamp(1rem,1.6vw,1.25rem)] font-normal tabular-nums"
          style={{ color: 'var(--text-tertiary)' }}
        >
          ({PAIRINGS.length})
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {PAIRINGS.map((pair, idx) => {
          const baseHeading = getFontById(pair.headingId);
          const baseBody = getFontById(pair.bodyId);
          if (!baseHeading || !baseBody) return null;

          const isSwapped = Boolean(swapped[pair.id]);
          const heading = isSwapped ? baseBody : baseHeading;
          const body = isSwapped ? baseHeading : baseBody;

          const isHeadingApplied = appliedFontId === heading.id;
          const isBodyApplied = appliedFontId === body.id;

          return (
            <article
              key={pair.id}
              className="card-enter flex flex-col overflow-hidden rounded-[14px] border"
              style={{
                animationDelay: `${Math.min(idx * 30, 240)}ms`,
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {/* Top Bar */}
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <h2 className="text-[14px] font-semibold">
                    {heading.name}{' '}
                    <span style={{ color: 'var(--text-tertiary)' }}>+</span>{' '}
                    {body.name}
                  </h2>
                  <p className="text-[11.5px]" style={{ color: 'var(--text-tertiary)' }}>
                    {pair.label}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSwapped((prev) => ({ ...prev, [pair.id]: !prev[pair.id] }))
                    }
                    className="pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <ArrowLeftRight size={12} />
                    Swap
                  </button>
                  <button
                    type="button"
                    onClick={() => copyPairImports(heading, body)}
                    className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                    title="Copy CSS imports"
                    aria-label={`Copy CSS for ${heading.name} and ${body.name}`}
                  >
                    <Copy size={13} />
                  </button>
                </div>
              </div>

              {/* Isolated Pairing Specimen */}
              <div className="flex-1 p-6 sm:p-8">
                <p
                  className="specimen-isolated mb-3 text-[11px] font-medium uppercase tracking-[0.08em]"
                  style={{
                    fontFamily: buildFontFamilyCss(body),
                    color: 'var(--text-tertiary)',
                  }}
                >
                  {pair.kicker}
                </p>
                <h3
                  className="specimen-isolated cursor-pointer text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.08] tracking-[-0.025em] transition-opacity hover:opacity-80"
                  style={{
                    fontFamily: buildFontFamilyCss(heading),
                    fontWeight: heading.defaultWeight,
                    color: 'var(--text-primary)',
                  }}
                  onClick={() => onOpenSpecimen(heading)}
                >
                  {pair.headline}
                </h3>
                <p
                  className="specimen-isolated mt-4 max-w-lg cursor-pointer text-[15px] leading-[1.6] transition-opacity hover:opacity-80"
                  style={{
                    fontFamily: buildFontFamilyCss(body),
                    fontWeight: 400,
                    color: 'var(--text-secondary)',
                  }}
                  onClick={() => onOpenSpecimen(body)}
                >
                  {pair.excerpt}
                </p>
              </div>

              {/* Footer Actions */}
              <div
                className="flex flex-wrap items-center gap-2 border-t px-5 py-3"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-hover)',
                }}
              >
                <button
                  type="button"
                  onClick={() => onApplyToWebsite(heading)}
                  className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium"
                  style={{
                    backgroundColor: isHeadingApplied
                      ? 'var(--accent)'
                      : 'var(--surface)',
                    borderColor: isHeadingApplied
                      ? 'var(--accent)'
                      : 'var(--border-strong)',
                    color: isHeadingApplied
                      ? 'var(--text-inverse)'
                      : 'var(--text-primary)',
                  }}
                >
                  {isHeadingApplied ? <Check size={12} strokeWidth={2.5} /> : <Type size={12} />}
                  {isHeadingApplied ? `${heading.name} active` : `Apply ${heading.name}`}
                </button>
                <button
                  type="button"
                  onClick={() => onApplyToWebsite(body)}
                  className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium"
                  style={{
                    backgroundColor: isBodyApplied
                      ? 'var(--accent)'
                      : 'var(--surface)',
                    borderColor: isBodyApplied
                      ? 'var(--accent)'
                      : 'var(--border-strong)',
                    color: isBodyApplied
                      ? 'var(--text-inverse)'
                      : 'var(--text-primary)',
                  }}
                >
                  {isBodyApplied ? <Check size={12} strokeWidth={2.5} /> : <Type size={12} />}
                  {isBodyApplied ? `${body.name} active` : `Apply ${body.name}`}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
