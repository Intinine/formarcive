import { useMemo, useState } from 'react';
import { Check, Copy, Layers } from 'lucide-react';
import { buildCombinedLinkTag, buildFontFamilyCss, getFontById } from '../data/fonts';
import {
  buildPaletteCss,
  getPaletteById,
  PALETTE_CATEGORIES,
} from '../data/palettes';
import { THEMES } from '../data/themes';
import { PaletteCategory, SiteTheme } from '../types/font';

interface ThemesViewProps {
  appliedThemeId: string | null;
  onApplyTheme: (theme: SiteTheme) => void;
  onNotify: (msg: string) => void;
}

export function ThemesView({
  appliedThemeId,
  onApplyTheme,
  onNotify,
}: ThemesViewProps) {
  const [category, setCategory] = useState<'All' | PaletteCategory>('All');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: THEMES.length };
    for (const t of THEMES) {
      const p = getPaletteById(t.paletteId);
      if (p) map[p.category] = (map[p.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (category === 'All') return THEMES;
    return THEMES.filter((t) => {
      const p = getPaletteById(t.paletteId);
      return p?.category === category;
    });
  }, [category]);

  const copyThemeBundle = async (theme: SiteTheme) => {
    const palette = getPaletteById(theme.paletteId);
    const heading = getFontById(theme.headingFontId);
    const body = getFontById(theme.bodyFontId);
    if (!palette || !heading || !body) return;

    const uniqueFonts = heading.id === body.id ? [heading] : [heading, body];
    const snippet = `<!-- ${theme.name} Fonts -->\n${buildCombinedLinkTag(
      uniqueFonts
    )}\n\n/* ${theme.name} Theme */\n${buildPaletteCss(
      palette
    )}\n\n/* Typography */\n--font-heading: ${buildFontFamilyCss(
      heading
    )};\n--font-body: ${buildFontFamilyCss(body)};`;

    try {
      await navigator.clipboard.writeText(snippet);
      onNotify(`Copied ${theme.name} CSS & fonts`);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-9 sm:px-6 lg:px-10 lg:py-11">
      {/* Header */}
      <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 pb-6">
        <h1 className="text-[clamp(2.1rem,4.2vw,3.25rem)] font-bold leading-[1.03] tracking-[-0.03em]">
          Themes
        </h1>
        <span
          className="text-[clamp(1rem,1.6vw,1.25rem)] font-normal tabular-nums"
          style={{ color: 'var(--text-tertiary)' }}
        >
          ({filtered.length})
        </span>
      </div>

      {/* Category Filter Row */}
      <div
        className="mb-8 flex items-center gap-2 overflow-x-auto border-y py-3.5 no-scrollbar archive-chip-scroll"
        style={{ borderColor: 'var(--border)' }}
      >
        {PALETTE_CATEGORIES.map((cat) => {
          const isActive = category === cat;
          const count = counts[cat] ?? 0;
          if (cat !== 'All' && count === 0) return null;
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
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Theme Combination Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((theme, idx) => {
          const palette = getPaletteById(theme.paletteId);
          const heading = getFontById(theme.headingFontId);
          const body = getFontById(theme.bodyFontId);
          const mono = getFontById(theme.monoFontId);
          if (!palette || !heading || !body) return null;

          const isApplied = appliedThemeId === theme.id;
          const sameFont = heading.id === body.id;

          return (
            <article
              key={theme.id}
              className="card-enter flex flex-col overflow-hidden rounded-[14px] border transition-all duration-200 hover:border-[var(--border-strong)]"
              style={{
                animationDelay: `${Math.min(idx * 30, 240)}ms`,
                backgroundColor: 'var(--surface)',
                borderColor: isApplied ? 'var(--accent)' : 'var(--border)',
                boxShadow: isApplied
                  ? '0 0 0 1px var(--accent), var(--shadow-card-hover)'
                  : 'var(--shadow-card)',
              }}
            >
              {/* Isolated Mini Live Theme Preview */}
              <div
                className="relative flex flex-col justify-between p-6 sm:p-7"
                style={{
                  backgroundColor: palette.bg,
                  color: palette.textPrimary,
                }}
              >
                {/* Mini Top Bar */}
                <div
                  className="mb-6 flex items-center justify-between border-b pb-3"
                  style={{ borderColor: palette.border }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-[4px] text-[10px] font-bold"
                      style={{
                        backgroundColor: palette.accent,
                        color: palette.textInverse,
                        fontFamily: buildFontFamilyCss(heading),
                      }}
                    >
                      A
                    </span>
                    <span
                      className="specimen-isolated text-[12px] font-medium"
                      style={{
                        fontFamily: buildFontFamilyCss(body),
                        color: palette.textPrimary,
                      }}
                    >
                      {theme.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[
                      palette.bg,
                      palette.surface,
                      palette.textPrimary,
                      palette.accent,
                      palette.signal,
                    ].map((hex, i) => (
                      <span
                        key={`${theme.id}-dot-${i}`}
                        className="h-3 w-3 rounded-full border"
                        style={{
                          backgroundColor: hex,
                          borderColor: palette.borderStrong,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Mini Surface Card */}
                <div
                  className="rounded-[10px] border p-5"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  }}
                >
                  <p
                    className="specimen-isolated text-[11px] uppercase tracking-[0.06em]"
                    style={{
                      fontFamily: mono
                        ? buildFontFamilyCss(mono)
                        : buildFontFamilyCss(body),
                      color: palette.textTertiary,
                    }}
                  >
                    {theme.tag}
                  </p>
                  <h2
                    className="specimen-isolated mt-1.5 text-[clamp(1.65rem,2.6vw,2.2rem)] leading-[1.08] tracking-[-0.025em]"
                    style={{
                      fontFamily: buildFontFamilyCss(heading),
                      fontWeight: heading.defaultWeight,
                      color: palette.textPrimary,
                    }}
                  >
                    {theme.sampleTitle}
                  </h2>
                  <p
                    className="specimen-isolated mt-2.5 text-[14px] leading-[1.55]"
                    style={{
                      fontFamily: buildFontFamilyCss(body),
                      fontWeight: 400,
                      color: palette.textSecondary,
                    }}
                  >
                    {theme.sampleBody}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className="specimen-isolated inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-medium"
                      style={{
                        backgroundColor: palette.accent,
                        color: palette.textInverse,
                        fontFamily: buildFontFamilyCss(body),
                      }}
                    >
                      Button
                    </span>
                    <span
                      className="specimen-isolated inline-flex items-center rounded-full border px-3 py-1 text-[11.5px]"
                      style={{
                        borderColor: palette.borderStrong,
                        color: palette.textPrimary,
                        fontFamily: buildFontFamilyCss(body),
                      }}
                    >
                      {palette.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Metadata & Apply Footer */}
              <div
                className="mt-auto flex flex-col gap-3 border-t px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <div className="min-w-0 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  <p className="truncate font-medium" style={{ color: 'var(--text-primary)' }}>
                    {sameFont ? heading.name : `${heading.name} + ${body.name}`}
                  </p>
                  <p className="truncate text-[11.5px]" style={{ color: 'var(--text-tertiary)' }}>
                    Palette: {palette.name}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onApplyTheme(theme)}
                    aria-pressed={isApplied}
                    className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-[12px] font-medium transition-colors"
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
                        <Layers size={12.5} strokeWidth={2} />
                        Apply to this website
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyThemeBundle(theme)}
                    className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                    title="Copy theme CSS and font links"
                    aria-label={`Copy ${theme.name} CSS`}
                  >
                    <Copy size={12.5} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
