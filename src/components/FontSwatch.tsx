import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  RotateCcw,
  Type,
} from 'lucide-react';
import { buildFontFamilyCss } from '../data/fonts';
import { FontItem, ViewMode } from '../types/font';

interface FontSwatchProps {
  font: FontItem;
  viewMode: ViewMode;
  index: number;
  size: number;
  weight: number;
  onWeightChange: (fontId: string, newWeight: number) => void;
  onResetWeight: (fontId: string) => void;
  displayText: string;
  swatchFg: string | null;
  swatchBg: string | null;
  isApplied: boolean;
  onApplyToWebsite: (font: FontItem) => void;
  isSaved: boolean;
  onToggleSave: (fontId: string) => void;
  onOpenSpecimen: (font: FontItem) => void;
  onCopyCss: (font: FontItem) => void;
}

export function FontSwatch({
  font,
  viewMode,
  index,
  size,
  weight,
  onWeightChange,
  onResetWeight,
  displayText,
  swatchFg,
  swatchBg,
  isApplied,
  onApplyToWebsite,
  isSaved,
  onToggleSave,
  onOpenSpecimen,
  onCopyCss,
}: FontSwatchProps) {
  const isolatedFontFamily = buildFontFamilyCss(font);
  const weightCount = font.weights.length * (font.hasItalic ? 2 : 1);
  const isDefaultWeight = weight === font.defaultWeight;
  const hasMultipleWeights = font.weights.length > 1;
  const weightIndex = Math.max(0, font.weights.indexOf(weight));
  const lineHeight = size >= 64 ? 1.05 : size >= 44 ? 1.12 : 1.24;
  const letterSpacing =
    font.category === 'Monospace'
      ? '-0.02em'
      : font.category === 'Display' || size >= 52
      ? '-0.025em'
      : '-0.012em';

  const staggerDelay = Math.min(index * 16, 220);
  const previewBg = swatchBg ?? undefined;
  const previewFg = swatchFg ?? 'var(--text-primary)';
  const hasCustomBg = swatchBg !== null;

  if (viewMode === 'list') {
    return (
      <article
        className="card-enter group overflow-hidden rounded-[12px] border transition-all duration-200"
        style={{
          animationDelay: `${staggerDelay}ms`,
          backgroundColor: 'var(--surface)',
          borderColor: isApplied ? 'var(--accent)' : 'var(--border)',
          boxShadow: isApplied ? '0 0 0 1px var(--accent)' : 'var(--shadow-card)',
        }}
      >
        <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:gap-8 lg:px-6 lg:py-5">
          {/* Meta Column */}
          <div className="flex shrink-0 items-start justify-between gap-3 lg:w-52 lg:flex-col lg:justify-center">
            <div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenSpecimen(font)}
                  className="cursor-pointer text-left text-[15px] font-semibold tracking-[-0.01em] transition-opacity hover:opacity-70"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {font.name}
                </button>
                {isApplied && (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--signal-active)' }}
                    title="Applied to website"
                  />
                )}
              </div>
              <p
                className="mt-0.5 text-[12px]"
                style={{ color: 'var(--text-tertiary)' }}
              >
                {font.category} · {weightCount} {weightCount === 1 ? 'style' : 'styles'}
                {font.isVariable ? ' · Variable' : ''}
              </p>
              <p
                className="mt-0.5 hidden text-[11.5px] lg:block"
                style={{ color: 'var(--text-tertiary)' }}
              >
                {font.foundry}
              </p>
            </div>

            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => onToggleSave(font.id)}
                className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  color: isSaved ? 'var(--text-primary)' : 'var(--text-tertiary)',
                }}
                aria-label={isSaved ? `Remove ${font.name} from saved` : `Save ${font.name}`}
              >
                <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Isolated Specimen Preview */}
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onOpenSpecimen(font)}
              className={`w-full cursor-pointer rounded-[10px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                hasCustomBg ? 'border px-4 py-3.5' : ''
              }`}
              style={{
                backgroundColor: previewBg,
                borderColor: hasCustomBg ? 'var(--border)' : 'transparent',
              }}
              aria-label={`Open specimen for ${font.name}`}
            >
              <p
                className="specimen-isolated line-clamp-2 transition-[font-size] duration-75"
                style={{
                  fontFamily: isolatedFontFamily,
                  fontSize: `${size}px`,
                  fontWeight: weight,
                  lineHeight,
                  letterSpacing,
                  color: previewFg,
                }}
              >
                {displayText}
              </p>
            </button>
          </div>

          {/* Right Controls Column */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => onToggleSave(font.id)}
              className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: 'var(--border)',
                color: isSaved ? 'var(--text-primary)' : 'var(--text-tertiary)',
              }}
              aria-label={isSaved ? `Remove ${font.name} from saved` : `Save ${font.name}`}
              title={isSaved ? 'Saved' : 'Save font'}
            >
              <Bookmark size={13} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => onCopyCss(font)}
              className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-secondary)',
              }}
              aria-label={`Copy CSS for ${font.name}`}
              title="Copy CSS font-family"
            >
              <Copy size={13} />
            </button>
            <button
              type="button"
              onClick={() => onOpenSpecimen(font)}
              className="pressable inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-3.5 text-[12px] font-medium transition-colors hover:border-[var(--border-strong)]"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              Specimen
              <ArrowUpRight size={12} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Individual Weight Slider + Apply to Website */}
        <div
          className="flex flex-col gap-3 border-t px-5 py-3 sm:flex-row sm:items-center sm:justify-between lg:px-6"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--surface-hover)',
          }}
        >
          <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
            <label
              htmlFor={`weight-list-${font.id}`}
              className="shrink-0 text-[11px] font-medium"
              style={{ color: 'var(--text-tertiary)' }}
            >
              Weight
            </label>
            <input
              id={`weight-list-${font.id}`}
              type="range"
              min={0}
              max={Math.max(0, font.weights.length - 1)}
              step={1}
              disabled={!hasMultipleWeights}
              value={weightIndex}
              onChange={(e) => {
                const next = font.weights[Number(e.target.value)];
                if (next !== undefined) onWeightChange(font.id, next);
              }}
              className="archive-slider disabled:cursor-not-allowed disabled:opacity-40"
              aria-label={`${font.name} font weight`}
            />
            <span
              className="w-10 shrink-0 text-right text-[11.5px] font-medium tabular-nums"
              style={{ color: 'var(--text-secondary)' }}
            >
              {weight}
            </span>
            {!isDefaultWeight && (
              <button
                type="button"
                onClick={() => onResetWeight(font.id)}
                className="pressable shrink-0 cursor-pointer rounded-full p-1 hover:bg-[var(--accent-soft)]"
                style={{ color: 'var(--text-tertiary)' }}
                title={`Reset ${font.name} weight to ${font.defaultWeight}`}
                aria-label={`Reset ${font.name} weight`}
              >
                <RotateCcw size={11} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onApplyToWebsite(font)}
              aria-pressed={isApplied}
              className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
              style={{
                backgroundColor: isApplied ? 'var(--accent)' : 'var(--surface)',
                borderColor: isApplied ? 'var(--accent)' : 'var(--border-strong)',
                color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
              }}
            >
              {isApplied ? (
                <>
                  <Check size={12} strokeWidth={2.5} />
                  Applied to website
                </>
              ) : (
                <>
                  <Type size={12} strokeWidth={2} />
                  Apply to this website
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onOpenSpecimen(font)}
              className="pressable inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-medium lg:hidden"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              Specimen
            </button>
          </div>
        </div>
      </article>
    );
  }

  // ─── DEFAULT: SIDE-BY-SIDE SWATCH CARD (GRID VIEW) ────────
  return (
    <article
      className="card-enter group flex h-full flex-col overflow-hidden rounded-[14px] border transition-all duration-200 hover:border-[var(--border-strong)]"
      style={{
        animationDelay: `${staggerDelay}ms`,
        backgroundColor: 'var(--surface)',
        borderColor: isApplied ? 'var(--accent)' : 'var(--border)',
        boxShadow: isApplied
          ? '0 0 0 1px var(--accent), var(--shadow-card-hover)'
          : 'var(--shadow-card)',
      }}
    >
      {/* Top Card Meta */}
      <div className="flex items-start justify-between gap-3 px-5 pt-4.5 pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenSpecimen(font)}
              className="cursor-pointer truncate rounded-sm text-left text-[15px] font-semibold tracking-[-0.01em] transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
              style={{ color: 'var(--text-primary)' }}
            >
              {font.name}
            </button>
            {isApplied && (
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--signal-active)' }}
                title="Applied to website"
              />
            )}
          </div>
          <p
            className="mt-0.5 truncate text-[12px]"
            style={{ color: 'var(--text-tertiary)' }}
          >
            {font.category} · {weightCount} {weightCount === 1 ? 'style' : 'styles'}
            {font.isVariable ? ' · Variable' : ''}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleSave(font.id)}
            className="pressable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
            style={{
              color: isSaved ? 'var(--text-primary)' : 'var(--text-tertiary)',
            }}
            aria-label={isSaved ? `Remove ${font.name} from saved` : `Save ${font.name}`}
            title={isSaved ? 'Saved' : 'Save font'}
          >
            <Bookmark size={13.5} strokeWidth={1.85} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => onOpenSpecimen(font)}
            className="pressable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
            style={{ color: 'var(--text-secondary)' }}
            aria-label={`Inspect ${font.name} specimen`}
            title="Open specimen"
          >
            <ArrowUpRight size={14} strokeWidth={1.85} />
          </button>
        </div>
      </div>

      {/* Isolated Specimen Canvas (supports custom swatch FG/BG!) */}
      <div className={`flex flex-1 flex-col px-3 pb-3 ${hasCustomBg ? 'pt-0' : ''}`}>
        <div
          className={`flex min-h-[164px] flex-1 cursor-pointer flex-col justify-center overflow-hidden rounded-[10px] px-3 py-5 transition-colors ${
            hasCustomBg ? 'border px-4' : ''
          }`}
          style={{
            backgroundColor: previewBg,
            borderColor: hasCustomBg ? 'var(--border)' : 'transparent',
          }}
          onClick={() => onOpenSpecimen(font)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenSpecimen(font);
            }
          }}
          aria-label={`Open specimen for ${font.name}`}
        >
          <p
            className="specimen-isolated line-clamp-3 transition-[font-size] duration-75"
            style={{
              fontFamily: isolatedFontFamily,
              fontSize: `${size}px`,
              fontWeight: weight,
              lineHeight,
              letterSpacing,
              color: previewFg,
            }}
          >
            {displayText}
          </p>
        </div>
      </div>

      {/* Foundry & Source */}
      <div
        className="mt-auto flex items-center justify-between px-5 pb-3 text-[11px]"
        style={{ color: 'var(--text-tertiary)' }}
      >
        <span className="truncate pr-2">{font.foundry}</span>
        <span className="shrink-0">{font.source}</span>
      </div>

      {/* Per-Swatch Weight Slider */}
      <div
        className="border-t px-5 py-2.5"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface-hover)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <label
            htmlFor={`weight-grid-${font.id}`}
            className="shrink-0 text-[11px] font-medium"
            style={{ color: 'var(--text-tertiary)' }}
          >
            Weight
          </label>
          <input
            id={`weight-grid-${font.id}`}
            type="range"
            min={0}
            max={Math.max(0, font.weights.length - 1)}
            step={1}
            disabled={!hasMultipleWeights}
            value={weightIndex}
            onChange={(e) => {
              const next = font.weights[Number(e.target.value)];
              if (next !== undefined) onWeightChange(font.id, next);
            }}
            className="archive-slider disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={`${font.name} font weight slider`}
          />
          <span
            className="w-9 shrink-0 text-right text-[11.5px] font-medium tabular-nums"
            style={{ color: 'var(--text-secondary)' }}
          >
            {weight}
          </span>
          {!isDefaultWeight && (
            <button
              type="button"
              onClick={() => onResetWeight(font.id)}
              className="pressable shrink-0 cursor-pointer rounded-full p-0.5 transition-colors hover:bg-[var(--accent-soft)]"
              style={{ color: 'var(--text-tertiary)' }}
              title={`Reset ${font.name} weight to ${font.defaultWeight}`}
              aria-label={`Reset ${font.name} weight`}
            >
              <RotateCcw size={11} />
            </button>
          )}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div
        className="flex items-center justify-between gap-2 border-t px-5 py-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <button
          type="button"
          onClick={() => onApplyToWebsite(font)}
          aria-pressed={isApplied}
          className="pressable flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          style={{
            backgroundColor: isApplied ? 'var(--accent)' : 'transparent',
            borderColor: isApplied ? 'var(--accent)' : 'var(--border-strong)',
            color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
          }}
        >
          {isApplied ? (
            <>
              <Check size={12.5} strokeWidth={2.5} />
              <span>Applied to website</span>
            </>
          ) : (
            <>
              <Type size={12.5} strokeWidth={2} />
              <span>Apply to this website</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onCopyCss(font)}
          className="pressable flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--text-secondary)',
          }}
          aria-label={`Copy CSS font-family for ${font.name}`}
          title="Copy CSS font-family"
        >
          <Copy size={12.5} strokeWidth={1.85} />
        </button>
      </div>
    </article>
  );
}
