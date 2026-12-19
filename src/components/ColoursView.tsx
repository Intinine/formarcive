import { useMemo, useState } from 'react';
import { Check, Copy, LayoutGrid, List, Palette } from 'lucide-react';
import {
  buildPaletteCss,
  getContrastRatio,
  getWcagLabel,
  PALETTE_CATEGORIES,
  PALETTES,
} from '../data/palettes';
import { ColorPalette, PaletteCategory, ViewMode } from '../types/font';

interface ColoursViewProps {
  appliedPaletteId: string | null;
  onApplyPalette: (palette: ColorPalette) => void;
  onNotify: (msg: string) => void;
}

export function ColoursView({
  appliedPaletteId,
  onApplyPalette,
  onNotify,
}: ColoursViewProps) {
  const [category, setCategory] = useState<'All' | PaletteCategory>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PALETTES.length };
    for (const p of PALETTES) {
      map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (category === 'All') return PALETTES;
    return PALETTES.filter((p) => p.category === category);
  }, [category]);

  const copyHex = async (label: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex.toUpperCase());
      onNotify(`Copied ${label} ${hex.toUpperCase()}`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  const copyCss = async (palette: ColorPalette) => {
    try {
      await navigator.clipboard.writeText(buildPaletteCss(palette));
      onNotify(`Copied CSS variables for ${palette.name}`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-9 sm:px-6 lg:px-10 lg:py-11">
      {/* Header */}
      <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 pb-6">
        <h1 className="text-[clamp(2.1rem,4.2vw,3.25rem)] font-bold leading-[1.03] tracking-[-0.03em]">
          Colours
        </h1>
        <span
          className="text-[clamp(1rem,1.6vw,1.25rem)] font-normal tabular-nums"
          style={{ color: 'var(--text-tertiary)' }}
        >
          ({filtered.length})
        </span>
      </div>

      {/* Category Pills + View Toggle */}
      <div
        className="mb-8 flex flex-col gap-3 border-y py-3.5 sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="archive-chip-scroll flex items-center gap-2 overflow-x-auto no-scrollbar">
          {PALETTE_CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                style={{
                  backgroundColor: isActive ? 'var(--accent)' : 'var(--surface)',
                  borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                  color: isActive ? 'var(--text-inverse)' : 'var(--text-primary)',
                }}
              >
                <span>{cat}</span>
                <span
                  className="text-[11px] tabular-nums"
                  style={{
                    color: isActive
                      ? 'color-mix(in srgb, var(--text-inverse) 72%, transparent)'
                      : 'var(--text-tertiary)',
                  }}
                >
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className="inline-flex w-fit items-center rounded-[8px] border p-0.5"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
          role="group"
          aria-label="Palette view mode"
        >
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            aria-label="Grid view"
            className="pressable flex h-7 w-8 cursor-pointer items-center justify-center rounded-[6px]"
            style={{
              backgroundColor: viewMode === 'grid' ? 'var(--accent)' : 'transparent',
              color:
                viewMode === 'grid'
                  ? 'var(--text-inverse)'
                  : 'var(--text-secondary)',
            }}
          >
            <LayoutGrid size={14} strokeWidth={1.9} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-pressed={viewMode === 'list'}
            aria-label="List view"
            className="pressable flex h-7 w-8 cursor-pointer items-center justify-center rounded-[6px]"
            style={{
              backgroundColor: viewMode === 'list' ? 'var(--accent)' : 'transparent',
              color:
                viewMode === 'list'
                  ? 'var(--text-inverse)'
                  : 'var(--text-secondary)',
            }}
          >
            <List size={14} strokeWidth={1.9} />
          </button>
        </div>
      </div>

      {/* Palettes Grid / List */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3'
            : 'flex flex-col gap-3.5'
        }
      >
        {filtered.map((palette, index) => {
          const isApplied = appliedPaletteId === palette.id;
          const contrast = getContrastRatio(palette.textPrimary, palette.bg);
          const wcag = contrast ? getWcagLabel(contrast) : '';
          const swatches = [
            { role: 'BG', hex: palette.bg },
            { role: 'Surface', hex: palette.surface },
            { role: 'Ink', hex: palette.textPrimary },
            { role: 'Muted', hex: palette.textSecondary },
            { role: 'Accent', hex: palette.accent },
          ];

          if (viewMode === 'list') {
            return (
              <article
                key={palette.id}
                className="card-enter flex flex-col overflow-hidden rounded-[12px] border lg:flex-row lg:items-center"
                style={{
                  animationDelay: `${Math.min(index * 20, 200)}ms`,
                  backgroundColor: 'var(--surface)',
                  borderColor: isApplied ? 'var(--accent)' : 'var(--border)',
                  boxShadow: isApplied
                    ? '0 0 0 1px var(--accent)'
                    : 'var(--shadow-card)',
                }}
              >
                <div className="flex shrink-0 items-center justify-between gap-3 px-5 py-4 lg:w-56 lg:flex-col lg:items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-[15px] font-semibold">{palette.name}</h2>
                      {isApplied && (
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: 'var(--signal-active)' }}
                        />
                      )}
                    </div>
                    <p
                      className="mt-0.5 text-[12px] tabular-nums"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      {palette.category}
                      {contrast ? ` · ${contrast.toFixed(1)}:1 ${wcag}` : ''}
                    </p>
                  </div>
                </div>

                {/* 5 Colour Strips */}
                <div className="grid flex-1 grid-cols-5 border-y lg:border-x lg:border-y-0" style={{ borderColor: 'var(--border)' }}>
                  {swatches.map((sw) => (
                    <button
                      key={sw.role}
                      type="button"
                      onClick={() => copyHex(sw.role, sw.hex)}
                      className="group relative flex h-20 cursor-pointer flex-col justify-end p-2 text-left transition-opacity hover:opacity-90"
                      style={{ backgroundColor: sw.hex }}
                      title={`Copy ${sw.role} ${sw.hex.toUpperCase()}`}
                    >
                      <span
                        className="rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tabular-nums opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                        style={{
                          backgroundColor: 'rgba(17,17,16,0.68)',
                          color: '#ffffff',
                        }}
                      >
                        {sw.hex}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-2 px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => onApplyPalette(palette)}
                    aria-pressed={isApplied}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium"
                    style={{
                      backgroundColor: isApplied ? 'var(--accent)' : 'transparent',
                      borderColor: isApplied ? 'var(--accent)' : 'var(--border-strong)',
                      color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
                    }}
                  >
                    {isApplied ? <Check size={12} strokeWidth={2.5} /> : <Palette size={12} />}
                    {isApplied ? 'Applied to website' : 'Apply to this website'}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyCss(palette)}
                    className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                    title="Copy CSS variables"
                    aria-label={`Copy CSS for ${palette.name}`}
                  >
                    <Copy size={12.5} />
                  </button>
                </div>
              </article>
            );
          }

          return (
            <article
              key={palette.id}
              className="card-enter flex h-full flex-col overflow-hidden rounded-[14px] border transition-all duration-200 hover:border-[var(--border-strong)]"
              style={{
                animationDelay: `${Math.min(index * 24, 240)}ms`,
                backgroundColor: 'var(--surface)',
                borderColor: isApplied ? 'var(--accent)' : 'var(--border)',
                boxShadow: isApplied
                  ? '0 0 0 1px var(--accent), var(--shadow-card-hover)'
                  : 'var(--shadow-card)',
              }}
            >
              {/* Meta */}
              <div className="flex items-start justify-between gap-2 px-5 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15px] font-semibold tracking-[-0.01em]">
                      {palette.name}
                    </h2>
                    {isApplied && (
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: 'var(--signal-active)' }}
                      />
                    )}
                  </div>
                  <p
                    className="mt-0.5 text-[12px] tabular-nums"
                    style={{ color: 'var(--text-tertiary)' }}
                  >
                    {palette.category} · {palette.isDark ? 'Dark' : 'Light'}
                  </p>
                </div>
                {contrast !== null && (
                  <span
                    className="rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-secondary)',
                      backgroundColor: 'var(--surface-muted)',
                    }}
                  >
                    {contrast.toFixed(1)}:1 {wcag}
                  </span>
                )}
              </div>

              {/* 5 Connected Colour Swatches */}
              <div
                className="mx-4 grid h-28 grid-cols-5 overflow-hidden rounded-[10px] border"
                style={{ borderColor: 'var(--border)' }}
              >
                {swatches.map((sw) => (
                  <button
                    key={sw.role}
                    type="button"
                    onClick={() => copyHex(sw.role, sw.hex)}
                    className="group relative flex cursor-pointer items-end justify-center pb-2 transition-transform hover:z-10 hover:scale-[1.03]"
                    style={{ backgroundColor: sw.hex }}
                    title={`Click to copy ${sw.role} (${sw.hex.toUpperCase()})`}
                    aria-label={`Copy ${palette.name} ${sw.role} colour ${sw.hex}`}
                  >
                    <span
                      className="rounded px-1.5 py-0.5 text-[9.5px] font-medium uppercase opacity-0 transition-opacity group-hover:opacity-100"
                      style={{
                        backgroundColor: 'rgba(17,17,16,0.7)',
                        color: '#ffffff',
                      }}
                    >
                      Copy
                    </span>
                  </button>
                ))}
              </div>

              {/* Hex Legend Row */}
              <div className="grid grid-cols-5 gap-1 px-4 pt-2.5 pb-4 text-center">
                {swatches.map((sw) => (
                  <button
                    key={`${sw.role}-hex`}
                    type="button"
                    onClick={() => copyHex(sw.role, sw.hex)}
                    className="cursor-pointer rounded px-0.5 py-0.5 transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <span
                      className="block text-[10px] font-medium"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      {sw.role}
                    </span>
                    <span
                      className="block text-[10.5px] font-medium uppercase tabular-nums"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {sw.hex}
                    </span>
                  </button>
                ))}
              </div>

              {/* Footer Action */}
              <div
                className="mt-auto flex items-center justify-between gap-2 border-t px-5 py-3"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface-hover)',
                }}
              >
                <button
                  type="button"
                  onClick={() => onApplyPalette(palette)}
                  aria-pressed={isApplied}
                  className="pressable flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors"
                  style={{
                    backgroundColor: isApplied ? 'var(--accent)' : 'transparent',
                    borderColor: isApplied ? 'var(--accent)' : 'var(--border-strong)',
                    color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
                  }}
                >
                  {isApplied ? (
                    <>
                      <Check size={12.5} strokeWidth={2.5} />
                      Applied to website
                    </>
                  ) : (
                    <>
                      <Palette size={12.5} strokeWidth={2} />
                      Apply to this website
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => copyCss(palette)}
                  className="pressable flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                  title="Copy CSS variables"
                  aria-label={`Copy CSS variables for ${palette.name}`}
                >
                  <Copy size={12.5} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
