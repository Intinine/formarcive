import {
  ArrowLeftRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { CATEGORIES, TAGS } from '../data/fonts';
import { getContrastRatio, getWcagLabel } from '../data/palettes';
import {
  FontCategory,
  FontTag,
  SortOption,
  ViewMode,
} from '../types/font';

interface FilterBarProps {
  selectedCategory: 'All' | FontCategory;
  onSelectCategory: (cat: 'All' | FontCategory) => void;
  selectedTags: FontTag[];
  onToggleTag: (tag: FontTag) => void;
  onClearFilters: () => void;
  categoryCounts: Record<string, number>;
  filteredCount: number;
  previewText: string;
  onPreviewTextChange: (text: string) => void;
  globalSize: number | null;
  onGlobalSizePreset: (size: number) => void;
  onResetAllSizes: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeStatusLabel: string | null;
  hasCustomizations: boolean;
  onResetAll: () => void;
  swatchFg: string | null;
  swatchBg: string | null;
  defaultFgHex: string;
  defaultBgHex: string;
  onSwatchFgChange: (hex: string | null) => void;
  onSwatchBgChange: (hex: string | null) => void;
  onSwapSwatchColors: () => void;
  onResetSwatchColors: () => void;
}

const SIZE_PRESETS = [28, 40, 56, 72];

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'popular', label: 'Popular' },
  { id: 'new', label: 'New' },
  { id: 'alpha', label: 'A–Z' },
  { id: 'weights', label: 'Weights' },
];

const QUICK_FG_PRESETS = ['#141413', '#ffffff', '#f5efe6', '#c84b28', '#1847b8', '#2c5234'];
const QUICK_BG_PRESETS = ['#ffffff', '#f4f3ef', '#141413', '#0c1f3f', '#f7ece4', '#1b2921'];

function normalizeHex(input: string): string | null {
  const trimmed = input.trim();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (/^#[0-9a-fA-F]{6}$/.test(withHash)) return withHash.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(withHash)) {
    const [, r, g, b] = withHash;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return null;
}

export function FilterBar({
  selectedCategory,
  onSelectCategory,
  selectedTags,
  onToggleTag,
  onClearFilters,
  categoryCounts,
  filteredCount,
  previewText,
  onPreviewTextChange,
  globalSize,
  onGlobalSizePreset,
  onResetAllSizes,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  searchQuery,
  onSearchChange,
  activeStatusLabel,
  hasCustomizations,
  onResetAll,
  swatchFg,
  swatchBg,
  defaultFgHex,
  defaultBgHex,
  onSwatchFgChange,
  onSwatchBgChange,
  onSwapSwatchColors,
  onResetSwatchColors,
}: FilterBarProps) {
  const hasFilters =
    selectedCategory !== 'All' ||
    selectedTags.length > 0 ||
    searchQuery.trim().length > 0;

  const effectiveFg = swatchFg ?? defaultFgHex;
  const effectiveBg = swatchBg ?? defaultBgHex;
  const hasCustomSwatchColors = swatchFg !== null || swatchBg !== null;
  const contrast = getContrastRatio(effectiveFg, effectiveBg);
  const wcag = contrast ? getWcagLabel(contrast) : null;

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-9 sm:px-6 lg:px-10 lg:pt-11">
      {/* Minimal Header — no taglines */}
      <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
          <h1 className="text-[clamp(2.1rem,4.2vw,3.25rem)] font-bold leading-[1.03] tracking-[-0.03em]">
            {selectedCategory === 'All' ? 'All Fonts' : `${selectedCategory} Fonts`}
          </h1>
          <span
            className="text-[clamp(1rem,1.6vw,1.25rem)] font-normal tabular-nums"
            style={{ color: 'var(--text-tertiary)' }}
          >
            ({filteredCount})
          </span>
        </div>

        {/* Mobile/Tablet Active Status Pill */}
        {hasCustomizations && activeStatusLabel && (
          <div
            className="inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] lg:hidden"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--signal-active)' }}
            />
            <span>{activeStatusLabel}</span>
            <button
              type="button"
              onClick={onResetAll}
              className="ml-1 inline-flex cursor-pointer items-center gap-1 font-medium underline underline-offset-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              <RotateCcw size={11} />
              Reset
            </button>
          </div>
        )}
      </div>

      {/* Category Pills (Row 1) */}
      <div className="archive-chip-scroll flex items-center gap-2 overflow-x-auto pb-2.5 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          const count = categoryCounts[cat] ?? 0;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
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
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Style Tags (Row 2) */}
      <div className="archive-chip-scroll flex items-center gap-1.5 overflow-x-auto pb-5 pt-1 no-scrollbar">
        {TAGS.map((tag) => {
          const isActive = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onToggleTag(tag)}
              className="pressable shrink-0 cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
              style={{
                backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {tag}
            </button>
          );
        })}

        {hasFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="pressable ml-1 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors hover:bg-[var(--accent-soft)]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={12} strokeWidth={2} />
            Clear filters
          </button>
        )}
      </div>

      {/* Mobile Search */}
      <div className="relative mb-4 lg:hidden">
        <Search
          size={14}
          strokeWidth={1.75}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: 'var(--text-tertiary)' }}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search fonts..."
          aria-label="Search fonts"
          className="h-10 w-full rounded-[10px] border pl-9 pr-9 text-[13px] focus:border-[var(--border-focus)] focus:outline-none"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Controls Toolbar */}
      <div
        className="flex flex-col gap-3 border-t py-3.5 xl:flex-row xl:items-center xl:justify-between"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="relative flex-1 sm:w-64 sm:flex-none lg:w-72">
            <input
              type="text"
              value={previewText}
              onChange={(e) => onPreviewTextChange(e.target.value)}
              placeholder="Type custom preview text..."
              aria-label="Custom preview text"
              className="h-9 w-full rounded-[8px] border px-3 pr-8 text-[13px] transition-colors placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-focus)] focus:outline-none"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
            {previewText && (
              <button
                type="button"
                onClick={() => onPreviewTextChange('')}
                className="absolute right-2 top-1/2 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--accent-soft)]"
                style={{ color: 'var(--text-secondary)' }}
                aria-label="Reset preview text"
              >
                <X size={12} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span
              className="shrink-0 text-[12px] font-medium"
              style={{ color: 'var(--text-tertiary)' }}
            >
              All sizes:
            </span>
            <div className="flex items-center gap-1">
              {SIZE_PRESETS.map((size) => {
                const isActive = globalSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onGlobalSizePreset(size)}
                    className="pressable shrink-0 cursor-pointer rounded-full border px-2.5 py-1 text-[12px] font-medium tabular-nums transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                      borderColor: isActive ? 'var(--accent)' : 'transparent',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {size}px
                  </button>
                );
              })}
              {globalSize !== null && (
                <button
                  type="button"
                  onClick={onResetAllSizes}
                  className="pressable ml-0.5 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[12px] hover:bg-[var(--accent-soft)]"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  <RotateCcw size={11} />
                  Auto
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <div className="flex items-center gap-1" role="group" aria-label="Sort fonts">
            {SORT_OPTIONS.map((opt) => {
              const isActive = sortBy === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSortChange(opt.id)}
                  className="pressable cursor-pointer rounded-md px-2 py-1 text-[12.5px] font-medium transition-colors"
                  style={{
                    color: isActive ? 'var(--text-primary)' : 'var(--text-tertiary)',
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div
            className="h-5 w-px"
            style={{ backgroundColor: 'var(--border)' }}
            aria-hidden="true"
          />

          <div
            className="inline-flex items-center rounded-[8px] border p-0.5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Side-by-side grid view"
              title="Grid view"
              className="pressable flex h-7 w-8 cursor-pointer items-center justify-center rounded-[6px] transition-colors"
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
              onClick={() => onViewModeChange('list')}
              aria-pressed={viewMode === 'list'}
              aria-label="List view"
              title="List view"
              className="pressable flex h-7 w-8 cursor-pointer items-center justify-center rounded-[6px] transition-colors"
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
      </div>

      {/* Swatch Colour Section (Foreground & Background Picker) */}
      <div
        className="flex flex-col gap-3 border-y py-3.5 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderColor: 'var(--border)' }}
        aria-label="Swatch foreground and background colours"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
          <span
            className="text-[12px] font-semibold uppercase tracking-[0.05em]"
            style={{ color: 'var(--text-tertiary)' }}
          >
            Swatch colours
          </span>

          {/* Foreground Picker */}
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="swatch-fg-color"
              className="text-[12px] font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              Foreground
            </label>
            <div
              className="flex items-center gap-1.5 rounded-[8px] border px-1.5 py-1"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: swatchFg ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <input
                id="swatch-fg-color"
                type="color"
                value={effectiveFg}
                onChange={(e) => onSwatchFgChange(e.target.value)}
                className="color-swatch-input h-5 w-5"
                aria-label="Pick swatch foreground colour"
              />
              <input
                type="text"
                value={effectiveFg.toUpperCase()}
                onChange={(e) => {
                  const normalized = normalizeHex(e.target.value);
                  if (normalized) onSwatchFgChange(normalized);
                }}
                aria-label="Swatch foreground hex value"
                className="w-[68px] bg-transparent text-[11.5px] font-medium uppercase tabular-nums focus:outline-none"
                style={{ color: 'var(--text-primary)' }}
                maxLength={7}
              />
            </div>
            <div className="flex items-center gap-1">
              {QUICK_FG_PRESETS.map((hex) => (
                <button
                  key={`fg-${hex}`}
                  type="button"
                  onClick={() => onSwatchFgChange(hex)}
                  aria-label={`Set foreground to ${hex}`}
                  title={`Foreground ${hex.toUpperCase()}`}
                  className="pressable h-4.5 w-4.5 cursor-pointer rounded-full border transition-transform hover:scale-110"
                  style={{
                    backgroundColor: hex,
                    borderColor:
                      effectiveFg.toLowerCase() === hex
                        ? 'var(--accent)'
                        : 'var(--border-strong)',
                    boxShadow:
                      effectiveFg.toLowerCase() === hex
                        ? '0 0 0 2px var(--bg), 0 0 0 3.5px var(--accent)'
                        : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          <div
            className="hidden h-5 w-px sm:block"
            style={{ backgroundColor: 'var(--border)' }}
            aria-hidden="true"
          />

          {/* Background Picker */}
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="swatch-bg-color"
              className="text-[12px] font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              Background
            </label>
            <div
              className="flex items-center gap-1.5 rounded-[8px] border px-1.5 py-1"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: swatchBg ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <input
                id="swatch-bg-color"
                type="color"
                value={effectiveBg}
                onChange={(e) => onSwatchBgChange(e.target.value)}
                className="color-swatch-input h-5 w-5"
                aria-label="Pick swatch background colour"
              />
              <input
                type="text"
                value={effectiveBg.toUpperCase()}
                onChange={(e) => {
                  const normalized = normalizeHex(e.target.value);
                  if (normalized) onSwatchBgChange(normalized);
                }}
                aria-label="Swatch background hex value"
                className="w-[68px] bg-transparent text-[11.5px] font-medium uppercase tabular-nums focus:outline-none"
                style={{ color: 'var(--text-primary)' }}
                maxLength={7}
              />
            </div>
            <div className="flex items-center gap-1">
              {QUICK_BG_PRESETS.map((hex) => (
                <button
                  key={`bg-${hex}`}
                  type="button"
                  onClick={() => onSwatchBgChange(hex)}
                  aria-label={`Set background to ${hex}`}
                  title={`Background ${hex.toUpperCase()}`}
                  className="pressable h-4.5 w-4.5 cursor-pointer rounded-full border transition-transform hover:scale-110"
                  style={{
                    backgroundColor: hex,
                    borderColor:
                      effectiveBg.toLowerCase() === hex
                        ? 'var(--accent)'
                        : 'var(--border-strong)',
                    boxShadow:
                      effectiveBg.toLowerCase() === hex
                        ? '0 0 0 2px var(--bg), 0 0 0 3.5px var(--accent)'
                        : 'none',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Contrast & Swap/Reset */}
        <div className="flex items-center gap-2">
          {contrast !== null && wcag && (
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium tabular-nums"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-secondary)',
              }}
              title="WCAG contrast ratio between swatch foreground and background"
            >
              <span
                className="inline-flex h-4 w-4 items-center justify-center rounded-sm border text-[9px] font-bold"
                style={{
                  backgroundColor: effectiveBg,
                  color: effectiveFg,
                  borderColor: 'var(--border-strong)',
                }}
              >
                A
              </span>
              <span>{contrast.toFixed(1)}:1</span>
              <span style={{ color: 'var(--text-primary)' }}>{wcag}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onSwapSwatchColors}
            className="pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-medium transition-colors hover:border-[var(--border-strong)]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-secondary)',
            }}
            title="Swap foreground and background"
          >
            <ArrowLeftRight size={11.5} />
            Swap
          </button>

          {hasCustomSwatchColors && (
            <button
              type="button"
              onClick={onResetSwatchColors}
              className="pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium hover:bg-[var(--accent-soft)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <RotateCcw size={11} />
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
