import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Moon,
  Sun,
  Type,
  X,
} from 'lucide-react';
import {
  buildFontFamilyCss,
  getFontById,
  SAMPLE_PRESETS,
} from '../data/fonts';
import { FontItem } from '../types/font';

interface SpecimenModalProps {
  font: FontItem | null;
  onClose: () => void;
  swatchFg: string | null;
  swatchBg: string | null;
  isApplied: boolean;
  onApplyToWebsite: (font: FontItem) => void;
  isSaved: boolean;
  onToggleSave: (fontId: string) => void;
  onSelectFont: (font: FontItem) => void;
  onNotify: (msg: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const WEIGHT_NAMES: Record<number, string> = {
  300: 'Light',
  400: 'Regular',
  500: 'Medium',
  600: 'Semibold',
  700: 'Bold',
  800: 'Extrabold',
  900: 'Black',
};

type CaseMode = 'none' | 'uppercase' | 'lowercase' | 'capitalize';
type EmbedTab = 'link' | 'import' | 'css';

export function SpecimenModal({
  font,
  onClose,
  swatchFg,
  swatchBg,
  isApplied,
  onApplyToWebsite,
  isSaved,
  onToggleSave,
  onSelectFont,
  onNotify,
  theme,
  onToggleTheme,
}: SpecimenModalProps) {
  const [size, setSize] = useState(56);
  const [weight, setWeight] = useState(400);
  const [lineHeight, setLineHeight] = useState(1.15);
  const [tracking, setTracking] = useState(-0.02);
  const [isItalic, setIsItalic] = useState(false);
  const [caseMode, setCaseMode] = useState<CaseMode>('none');
  const [text, setText] = useState('');
  const [embedTab, setEmbedTab] = useState<EmbedTab>('link');
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [swapPair, setSwapPair] = useState(false);

  useEffect(() => {
    if (!font) return;
    setSize(font.category === 'Monospace' ? 38 : 56);
    setWeight(font.defaultWeight);
    setLineHeight(font.category === 'Monospace' ? 1.35 : 1.14);
    setTracking(font.category === 'Monospace' ? -0.01 : -0.02);
    setIsItalic(false);
    setCaseMode('none');
    setText(`${font.name} — ${font.sampleLine}`);
    setSwapPair(false);
    setCopiedEmbed(false);
  }, [font]);

  useEffect(() => {
    if (!font) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [font, onClose]);

  if (!font) return null;

  const isolatedFamily = buildFontFamilyCss(font);
  const pairFont = getFontById(font.recommendedPairId);
  const minW = font.weights[0];
  const maxW = font.weights[font.weights.length - 1];

  const embedSnippets: Record<EmbedTab, string> = {
    link: `<link href="${font.embedHref}" rel="stylesheet" />`,
    import: `@import url('${font.embedHref}');`,
    css: `font-family: ${buildFontFamilyCss(font)};`,
  };

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedSnippets[embedTab]);
      setCopiedEmbed(true);
      onNotify(`Copied ${embedTab.toUpperCase()} snippet for ${font.name}`);
      setTimeout(() => setCopiedEmbed(false), 1800);
    } catch {
      onNotify('Clipboard unavailable — select and copy manually');
    }
  };

  const pairHeading = swapPair && pairFont ? pairFont : font;
  const pairBody = swapPair && pairFont ? font : pairFont;

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(12, 12, 11, 0.56)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
    >
      <div
        className="modal-enter relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[16px] border"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="flex items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-7"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex min-w-0 items-center gap-2 text-[13px]">
            <span style={{ color: 'var(--text-tertiary)' }}>Archive</span>
            <span style={{ color: 'var(--border-strong)' }}>/</span>
            <h2
              id="specimen-modal-title"
              className="truncate font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {font.name}
            </h2>
            <span
              className="hidden rounded-full px-2 py-0.5 text-[11px] font-medium sm:inline"
              style={{
                backgroundColor: 'var(--surface-muted)',
                color: 'var(--text-secondary)',
              }}
            >
              {font.category}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title="Toggle theme"
            >
              {theme === 'light' ? <Moon size={13.5} /> : <Sun size={13.5} />}
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(font.id)}
              className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: isSaved ? 'var(--text-primary)' : 'var(--surface)',
                borderColor: isSaved ? 'var(--text-primary)' : 'var(--border)',
                color: isSaved ? 'var(--text-inverse)' : 'var(--text-primary)',
              }}
              aria-label={isSaved ? 'Remove from saved' : 'Save font'}
              title={isSaved ? 'Saved' : 'Save font'}
            >
              <Bookmark size={13.5} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onApplyToWebsite(font)}
              className="pressable hidden cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium sm:inline-flex"
              style={{
                backgroundColor: isApplied ? 'var(--text-primary)' : 'var(--surface)',
                borderColor: isApplied ? 'var(--text-primary)' : 'var(--border-strong)',
                color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
              }}
            >
              {isApplied ? <Check size={12.5} strokeWidth={2.5} /> : <Type size={12.5} />}
              {isApplied ? 'Applied to website' : 'Apply to this website'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-[var(--accent-soft)]"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
              aria-label="Close specimen tester"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          {/* Interactive Controls Bar */}
          <div
            className="grid grid-cols-2 gap-4 rounded-[12px] border p-4 sm:grid-cols-3 lg:grid-cols-6"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            {/* Size */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'var(--text-tertiary)' }}>Size</span>
                <span className="font-medium tabular-nums">{size}px</span>
              </div>
              <input
                type="range"
                min={16}
                max={140}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="archive-slider"
                aria-label="Specimen font size"
              />
            </div>

            {/* Weight */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'var(--text-tertiary)' }}>Weight</span>
                <span className="font-medium tabular-nums">{weight}</span>
              </div>
              <input
                type="range"
                min={minW}
                max={maxW}
                step={font.weights.length > 1 ? 100 : 1}
                disabled={font.weights.length === 1}
                value={weight}
                onChange={(e) => {
                  const raw = Number(e.target.value);
                  const closest = font.weights.reduce((prev, curr) =>
                    Math.abs(curr - raw) < Math.abs(prev - raw) ? curr : prev
                  );
                  setWeight(closest);
                }}
                className="archive-slider disabled:opacity-40"
                aria-label="Specimen font weight"
              />
            </div>

            {/* Line height */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'var(--text-tertiary)' }}>Line height</span>
                <span className="font-medium tabular-nums">{lineHeight.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.85}
                max={2.0}
                step={0.05}
                value={lineHeight}
                onChange={(e) => setLineHeight(Number(e.target.value))}
                className="archive-slider"
                aria-label="Specimen line height"
              />
            </div>

            {/* Tracking */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span style={{ color: 'var(--text-tertiary)' }}>Tracking</span>
                <span className="font-medium tabular-nums">
                  {tracking >= 0 ? `+${tracking.toFixed(2)}` : tracking.toFixed(2)}em
                </span>
              </div>
              <input
                type="range"
                min={-0.06}
                max={0.14}
                step={0.01}
                value={tracking}
                onChange={(e) => setTracking(Number(e.target.value))}
                className="archive-slider"
                aria-label="Specimen letter spacing"
              />
            </div>

            {/* Case & Italic */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                Case &amp; Style
              </span>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'none', label: 'Aa' },
                    { id: 'uppercase', label: 'AA' },
                    { id: 'lowercase', label: 'aa' },
                  ] as { id: CaseMode; label: string }[]
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCaseMode(c.id)}
                    className="pressable flex-1 cursor-pointer rounded-md border py-1 text-[11.5px] font-medium"
                    style={{
                      backgroundColor:
                        caseMode === c.id ? 'var(--text-primary)' : 'transparent',
                      borderColor:
                        caseMode === c.id ? 'var(--text-primary)' : 'var(--border)',
                      color:
                        caseMode === c.id
                          ? 'var(--text-inverse)'
                          : 'var(--text-secondary)',
                    }}
                  >
                    {c.label}
                  </button>
                ))}
                {font.hasItalic && (
                  <button
                    type="button"
                    onClick={() => setIsItalic((prev) => !prev)}
                    className="pressable flex-1 cursor-pointer rounded-md border py-1 text-[11.5px] italic font-medium"
                    style={{
                      backgroundColor: isItalic ? 'var(--text-primary)' : 'transparent',
                      borderColor: isItalic ? 'var(--text-primary)' : 'var(--border)',
                      color: isItalic ? 'var(--text-inverse)' : 'var(--text-secondary)',
                    }}
                    title="Toggle italic"
                  >
                    I
                  </button>
                )}
              </div>
            </div>

            {/* Presets */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                Sample text
              </span>
              <select
                value=""
                onChange={(e) => {
                  const found = SAMPLE_PRESETS.find((p) => p.id === e.target.value);
                  if (found) {
                    setText(found.text);
                    if (found.id === 'paragraph') {
                      setSize(22);
                      setLineHeight(1.55);
                      setTracking(0);
                    }
                  }
                }}
                className="h-[29px] cursor-pointer rounded-md border px-2 text-[12px] focus:border-[var(--border-focus)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Choose sample text preset"
              >
                <option value="" disabled>
                  Load preset…
                </option>
                {SAMPLE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Apply CTA */}
          <button
            type="button"
            onClick={() => onApplyToWebsite(font)}
            className="pressable mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border py-2 text-[13px] font-medium sm:hidden"
            style={{
              backgroundColor: isApplied ? 'var(--text-primary)' : 'var(--surface)',
              borderColor: isApplied ? 'var(--text-primary)' : 'var(--border-strong)',
              color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
            }}
          >
            {isApplied ? <Check size={14} strokeWidth={2.5} /> : <Type size={14} />}
            {isApplied ? 'Applied to this website' : 'Apply to this website'}
          </button>

          {/* Editable Live Specimen Stage */}
          <div
            className="mt-4 rounded-[14px] border px-6 py-8 sm:px-8 sm:py-10"
            style={{
              backgroundColor: swatchBg ?? 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              spellCheck={false}
              aria-label="Editable font specimen preview"
              className="specimen-isolated specimen-editable w-full resize-none bg-transparent"
              style={{
                fontFamily: isolatedFamily,
                fontSize: `${size}px`,
                fontWeight: weight,
                fontStyle: isItalic ? 'italic' : 'normal',
                lineHeight,
                letterSpacing: `${tracking}em`,
                textTransform: caseMode,
                color: swatchFg ?? 'var(--text-primary)',
              }}
            />
            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-[12px]"
              style={{
                borderColor: 'var(--border)',
                color: swatchFg ? swatchFg : 'var(--text-tertiary)',
                opacity: swatchFg ? 0.72 : 1,
              }}
            >
              <span>{font.description}</span>
              <span className="shrink-0 tabular-nums">
                {font.foundry} · {font.releasedYear}
              </span>
            </div>
          </div>

          {/* Weights */}
          <div className="mt-7">
            <h3
              className="mb-3 text-[12px] font-semibold uppercase tracking-[0.06em]"
              style={{ color: 'var(--text-tertiary)' }}
            >
              Weights
            </h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
              {font.weights.map((w) => {
                const active = weight === w && !isItalic;
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      setWeight(w);
                      setIsItalic(false);
                    }}
                    className="pressable flex cursor-pointer flex-col items-start rounded-[10px] border p-3 text-left transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--text-primary)' : 'var(--surface)',
                      borderColor: active ? 'var(--text-primary)' : 'var(--border)',
                      color: active ? 'var(--text-inverse)' : 'var(--text-primary)',
                    }}
                  >
                    <span
                      className="specimen-isolated text-[22px] leading-none"
                      style={{
                        fontFamily: isolatedFamily,
                        fontWeight: w,
                      }}
                    >
                      Aa
                    </span>
                    <span className="mt-2.5 text-[12px] font-medium">
                      {WEIGHT_NAMES[w] ?? w}
                    </span>
                    <span
                      className="text-[11px] tabular-nums"
                      style={{
                        color: active
                          ? 'color-mix(in srgb, var(--text-inverse) 70%, transparent)'
                          : 'var(--text-tertiary)',
                      }}
                    >
                      {w}
                    </span>
                  </button>
                );
              })}
              {font.hasItalic && (
                <button
                  type="button"
                  onClick={() => setIsItalic((prev) => !prev)}
                  className="pressable flex cursor-pointer flex-col items-start rounded-[10px] border p-3 text-left transition-colors"
                  style={{
                    backgroundColor: isItalic ? 'var(--text-primary)' : 'var(--surface)',
                    borderColor: isItalic ? 'var(--text-primary)' : 'var(--border)',
                    color: isItalic ? 'var(--text-inverse)' : 'var(--text-primary)',
                  }}
                >
                  <span
                    className="specimen-isolated text-[22px] leading-none italic"
                    style={{
                      fontFamily: isolatedFamily,
                      fontWeight: weight,
                    }}
                  >
                    Aa
                  </span>
                  <span className="mt-2.5 text-[12px] font-medium">Italic</span>
                  <span
                    className="text-[11px] tabular-nums"
                    style={{
                      color: isItalic
                        ? 'color-mix(in srgb, var(--text-inverse) 70%, transparent)'
                        : 'var(--text-tertiary)',
                    }}
                  >
                    {weight}i
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Pairing Preview + Embed Code Split */}
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {/* Pairing Preview */}
            {pairFont && pairBody && (
              <div
                className="flex flex-col rounded-[12px] border p-5"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div>
                    <h3
                      className="text-[12px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      Font pairing preview
                    </h3>
                    <p className="mt-0.5 text-[13px] font-medium">
                      {pairHeading.name} (Heading) + {pairBody.name} (Body)
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSwapPair((s) => !s)}
                      className="pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11px] font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        color: 'var(--text-secondary)',
                      }}
                      title="Swap heading and body roles"
                    >
                      <ArrowLeftRight size={11} />
                      Swap
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectFont(pairFont)}
                      className="pressable inline-flex h-7 cursor-pointer items-center rounded-full border px-2.5 text-[11px] font-medium"
                      style={{
                        borderColor: 'var(--border)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Open {pairFont.name}
                    </button>
                  </div>
                </div>

                <div
                  className="flex-1 rounded-[10px] border p-4"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <p
                    className="specimen-isolated text-[24px] leading-[1.15] tracking-[-0.02em]"
                    style={{
                      fontFamily: buildFontFamilyCss(pairHeading),
                      fontWeight: pairHeading.defaultWeight,
                    }}
                  >
                    Headings paired with plain reading text.
                  </p>
                  <p
                    className="specimen-isolated mt-2.5 text-[14px] leading-[1.6]"
                    style={{
                      fontFamily: buildFontFamilyCss(pairBody),
                      fontWeight: 400,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    Pairing contrasting classifications establishes hierarchy
                    through proportion, weight, and spacing.
                  </p>
                </div>
              </div>
            )}

            {/* Embed / Use Panel */}
            <div
              className="flex flex-col rounded-[12px] border p-5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3
                  className="text-[12px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  Use in your project
                </h3>
                <div
                  className="inline-flex rounded-full border p-0.5"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  {(['link', 'import', 'css'] as EmbedTab[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setEmbedTab(t)}
                      className="cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase"
                      style={{
                        backgroundColor:
                          embedTab === t ? 'var(--text-primary)' : 'transparent',
                        color:
                          embedTab === t
                            ? 'var(--text-inverse)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <pre
                className="flex-1 overflow-x-auto whitespace-pre-wrap break-all rounded-[10px] border p-3.5 text-[12px] leading-[1.55]"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                <code>{embedSnippets[embedTab]}</code>
              </pre>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmbed}
                  className="pressable inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 px-4 text-[12.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--text-inverse)',
                  }}
                >
                  {copiedEmbed ? <Check size={13} strokeWidth={2.5} /> : <Copy size={13} />}
                  {copiedEmbed ? 'Copied' : `Copy ${embedTab.toUpperCase()}`}
                </button>
                <a
                  href={font.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border py-2 px-4 text-[12.5px] font-medium"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Get from {font.source}
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
