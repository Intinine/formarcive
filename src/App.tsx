import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { ColoursView } from './components/ColoursView';
import { FilterBar } from './components/FilterBar';
import { FontSwatch } from './components/FontSwatch';
import { Navbar } from './components/Navbar';
import { PairingsView } from './components/PairingsView';
import { SavedDrawer } from './components/SavedDrawer';
import { SpecimenModal } from './components/SpecimenModal';
import { ThemesView } from './components/ThemesView';
import { Toast } from './components/Toast';
import {
  buildFontFamilyCss,
  DEFAULT_UI_FONT_STACK,
  FONTS,
  getFontById,
} from './data/fonts';
import {
  applyPaletteToRoot,
  clearPaletteFromRoot,
  getPaletteById,
} from './data/palettes';
import { getThemeById } from './data/themes';
import {
  ColorPalette,
  FontCategory,
  FontItem,
  FontTag,
  NavTab,
  SiteTheme,
  SortOption,
  ViewMode,
} from './types/font';

const STORAGE_KEYS = {
  themeMode: 'tta-theme',
  saved: 'tta-saved',
  appliedFont: 'tta-applied-font',
  appliedPalette: 'tta-applied-palette',
  appliedSiteTheme: 'tta-applied-site-theme',
  swatchFg: 'tta-swatch-fg',
  swatchBg: 'tta-swatch-bg',
};

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function readInitialMode(): 'light' | 'dark' {
  const stored = readStorage(STORAGE_KEYS.themeMode);
  return stored === 'dark' ? 'dark' : 'light';
}

function readInitialSaved(): string[] {
  try {
    const raw = readStorage(STORAGE_KEYS.saved);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

function readInitialColor(key: string): string | null {
  const raw = readStorage(key);
  return raw && /^#[0-9a-fA-F]{6}$/.test(raw) ? raw.toLowerCase() : null;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('fonts');
  const [selectedCategory, setSelectedCategory] = useState<'All' | FontCategory>('All');
  const [selectedTags, setSelectedTags] = useState<FontTag[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const [globalSize, setGlobalSize] = useState<number | null>(null);
  const [individualWeights, setIndividualWeights] = useState<Record<string, number>>({});

  // Custom swatch foreground & background colours (front page colour picker)
  const [swatchFg, setSwatchFg] = useState<string | null>(() =>
    readInitialColor(STORAGE_KEYS.swatchFg)
  );
  const [swatchBg, setSwatchBg] = useState<string | null>(() =>
    readInitialColor(STORAGE_KEYS.swatchBg)
  );

  // Website-wide mode, font, palette, and combined theme
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(readInitialMode);
  const [appliedSiteThemeId, setAppliedSiteThemeId] = useState<string | null>(() => {
    const id = readStorage(STORAGE_KEYS.appliedSiteTheme);
    return id && getThemeById(id) ? id : null;
  });
  const [appliedFontId, setAppliedFontId] = useState<string | null>(() => {
    const id = readStorage(STORAGE_KEYS.appliedFont);
    return id && getFontById(id) ? id : null;
  });
  const [appliedPaletteId, setAppliedPaletteId] = useState<string | null>(() => {
    const id = readStorage(STORAGE_KEYS.appliedPalette);
    return id && getPaletteById(id) ? id : null;
  });

  const [savedIds, setSavedIds] = useState<string[]>(readInitialSaved);
  const [specimenFont, setSpecimenFont] = useState<FontItem | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const appliedSiteTheme = useMemo(
    () => getThemeById(appliedSiteThemeId) ?? null,
    [appliedSiteThemeId]
  );
  const appliedFont = useMemo(() => getFontById(appliedFontId) ?? null, [appliedFontId]);
  const appliedPalette = useMemo(
    () => getPaletteById(appliedPaletteId) ?? null,
    [appliedPaletteId]
  );

  // Sync Palette (or default Light/Dark mode) to :root
  useEffect(() => {
    const root = document.documentElement;
    if (appliedPalette) {
      applyPaletteToRoot(appliedPalette);
    } else {
      clearPaletteFromRoot();
      root.setAttribute('data-theme', themeMode);
    }

    try {
      localStorage.setItem(STORAGE_KEYS.themeMode, themeMode);
      if (appliedPalette) {
        localStorage.setItem(STORAGE_KEYS.appliedPalette, appliedPalette.id);
      } else {
        localStorage.removeItem(STORAGE_KEYS.appliedPalette);
      }
    } catch {
      // ignore
    }
  }, [appliedPalette, themeMode]);

  // Sync --app-font & --app-heading-font (never touches .specimen-isolated inline fonts)
  useEffect(() => {
    const root = document.documentElement;
    if (appliedSiteTheme && !appliedFont) {
      const headingFont = getFontById(appliedSiteTheme.headingFontId);
      const bodyFont = getFontById(appliedSiteTheme.bodyFontId);
      root.style.setProperty(
        '--app-font',
        bodyFont ? buildFontFamilyCss(bodyFont) : DEFAULT_UI_FONT_STACK
      );
      root.style.setProperty(
        '--app-heading-font',
        headingFont ? buildFontFamilyCss(headingFont) : 'var(--app-font)'
      );
    } else {
      const stack = appliedFont
        ? buildFontFamilyCss(appliedFont)
        : DEFAULT_UI_FONT_STACK;
      root.style.setProperty('--app-font', stack);
      root.style.setProperty('--app-heading-font', stack);
    }

    try {
      if (appliedFont) {
        localStorage.setItem(STORAGE_KEYS.appliedFont, appliedFont.id);
      } else {
        localStorage.removeItem(STORAGE_KEYS.appliedFont);
      }
      if (appliedSiteTheme) {
        localStorage.setItem(STORAGE_KEYS.appliedSiteTheme, appliedSiteTheme.id);
      } else {
        localStorage.removeItem(STORAGE_KEYS.appliedSiteTheme);
      }
    } catch {
      // ignore
    }
  }, [appliedFont, appliedSiteTheme]);

  // Persist swatch colours
  useEffect(() => {
    try {
      if (swatchFg) localStorage.setItem(STORAGE_KEYS.swatchFg, swatchFg);
      else localStorage.removeItem(STORAGE_KEYS.swatchFg);
      if (swatchBg) localStorage.setItem(STORAGE_KEYS.swatchBg, swatchBg);
      else localStorage.removeItem(STORAGE_KEYS.swatchBg);
    } catch {
      // ignore
    }
  }, [swatchFg, swatchBg]);

  // Persist saved fonts
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const effectiveMode: 'light' | 'dark' = appliedPalette
    ? appliedPalette.isDark
      ? 'dark'
      : 'light'
    : themeMode;

  const defaultFgHex = appliedPalette
    ? appliedPalette.textPrimary
    : themeMode === 'dark'
    ? '#f4f3ef'
    : '#141413';

  const defaultBgHex = appliedPalette
    ? appliedPalette.surface
    : themeMode === 'dark'
    ? '#1b1b19'
    : '#ffffff';

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: FONTS.length };
    for (const f of FONTS) {
      counts[f.category] = (counts[f.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredFonts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = FONTS.filter((font) => {
      if (selectedCategory !== 'All' && font.category !== selectedCategory) {
        return false;
      }
      if (
        selectedTags.length > 0 &&
        !selectedTags.every((tag) => font.tags.includes(tag))
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          font.name,
          font.category,
          font.foundry,
          font.source,
          ...font.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'popular':
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'new':
        sorted.sort((a, b) => b.releasedYear - a.releasedYear || b.popularity - a.popularity);
        break;
      case 'alpha':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'weights':
        sorted.sort((a, b) => {
          const wa = a.weights.length * (a.hasItalic ? 2 : 1);
          const wb = b.weights.length * (b.hasItalic ? 2 : 1);
          return wb - wa || b.popularity - a.popularity;
        });
        break;
    }
    return sorted;
  }, [selectedCategory, selectedTags, searchQuery, sortBy]);

  const savedFonts = useMemo(
    () => savedIds.map((id) => getFontById(id)).filter((f): f is FontItem => Boolean(f)),
    [savedIds]
  );

  const handleToggleTag = useCallback((tag: FontTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCategory('All');
    setSelectedTags([]);
    setSearchQuery('');
  }, []);

  const handleGlobalSizePreset = useCallback((size: number) => {
    setGlobalSize(size);
  }, []);

  const handleResetAllSizes = useCallback(() => {
    setGlobalSize(null);
  }, []);

  const handleIndividualWeightChange = useCallback((fontId: string, newWeight: number) => {
    setIndividualWeights((prev) => ({ ...prev, [fontId]: newWeight }));
  }, []);

  const handleResetIndividualWeight = useCallback((fontId: string) => {
    setIndividualWeights((prev) => {
      const next = { ...prev };
      delete next[fontId];
      return next;
    });
  }, []);

  const handleSwapSwatchColors = useCallback(() => {
    const nextFg = swatchBg ?? defaultBgHex;
    const nextBg = swatchFg ?? defaultFgHex;
    setSwatchFg(nextFg);
    setSwatchBg(nextBg);
  }, [swatchFg, swatchBg, defaultFgHex, defaultBgHex]);

  const handleResetSwatchColors = useCallback(() => {
    setSwatchFg(null);
    setSwatchBg(null);
    notify('Reset swatch colours');
  }, [notify]);

  const handleApplyToWebsite = useCallback(
    (font: FontItem) => {
      setAppliedSiteThemeId(null);
      if (appliedFontId === font.id) {
        setAppliedFontId(null);
        notify('Restored default font (Inter)');
      } else {
        setAppliedFontId(font.id);
        notify(`Applied ${font.name}`);
      }
    },
    [appliedFontId, notify]
  );

  const handleApplyPalette = useCallback(
    (palette: ColorPalette) => {
      setAppliedSiteThemeId(null);
      if (appliedPaletteId === palette.id) {
        setAppliedPaletteId(null);
        notify('Restored default colours');
      } else {
        setAppliedPaletteId(palette.id);
        setThemeMode(palette.isDark ? 'dark' : 'light');
        notify(`Applied ${palette.name} palette`);
      }
    },
    [appliedPaletteId, notify]
  );

  const handleApplySiteTheme = useCallback(
    (siteTheme: SiteTheme) => {
      if (appliedSiteThemeId === siteTheme.id) {
        setAppliedSiteThemeId(null);
        setAppliedFontId(null);
        setAppliedPaletteId(null);
        notify('Restored default theme');
        return;
      }

      const palette = getPaletteById(siteTheme.paletteId);
      setAppliedSiteThemeId(siteTheme.id);
      setAppliedFontId(null);
      if (palette) {
        setAppliedPaletteId(palette.id);
        setThemeMode(palette.isDark ? 'dark' : 'light');
      }
      notify(`Applied ${siteTheme.name} theme`);
    },
    [appliedSiteThemeId, notify]
  );

  const handleToggleLightDark = useCallback(() => {
    const nextMode = effectiveMode === 'light' ? 'dark' : 'light';
    setAppliedPaletteId(null);
    setAppliedSiteThemeId(null);
    setThemeMode(nextMode);
  }, [effectiveMode]);

  const handleResetAll = useCallback(() => {
    setAppliedSiteThemeId(null);
    setAppliedFontId(null);
    setAppliedPaletteId(null);
    notify('Restored default site style');
  }, [notify]);

  const handleToggleSave = useCallback(
    (fontId: string) => {
      const font = getFontById(fontId);
      setSavedIds((prev) => {
        if (prev.includes(fontId)) {
          if (font) notify(`Removed ${font.name}`);
          return prev.filter((id) => id !== fontId);
        }
        if (font) notify(`Saved ${font.name}`);
        return [...prev, fontId];
      });
    },
    [notify]
  );

  const handleCopyCss = useCallback(
    async (font: FontItem) => {
      const css = `font-family: ${buildFontFamilyCss(font)};`;
      try {
        await navigator.clipboard.writeText(css);
        notify(`Copied CSS for ${font.name}`);
      } catch {
        notify('Clipboard unavailable');
      }
    },
    [notify]
  );

  const getSwatchSize = (font: FontItem): number => {
    if (globalSize !== null) return globalSize;
    return font.defaultSize;
  };

  const getSwatchWeight = (font: FontItem): number => {
    const custom = individualWeights[font.id];
    if (custom !== undefined && font.weights.includes(custom)) return custom;
    return font.defaultWeight;
  };

  const handleTabChange = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const hasCustomizations = Boolean(
    appliedSiteTheme || appliedFont || appliedPalette
  );

  const activeStatusLabel = appliedSiteTheme
    ? `Theme: ${appliedSiteTheme.name}`
    : appliedFont && appliedPalette
    ? `${appliedFont.name} · ${appliedPalette.name}`
    : appliedFont
    ? `Font: ${appliedFont.name}`
    : appliedPalette
    ? `Palette: ${appliedPalette.name}`
    : null;

  const activeFontSummary = appliedSiteTheme
    ? (() => {
        const h = getFontById(appliedSiteTheme.headingFontId);
        const b = getFontById(appliedSiteTheme.bodyFontId);
        if (!h || !b) return 'Inter';
        return h.id === b.id ? h.name : `${h.name} + ${b.name}`;
      })()
    : appliedFont
    ? appliedFont.name
    : 'Inter';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalFonts={FONTS.length}
        activeStatusLabel={activeStatusLabel}
        hasCustomizations={hasCustomizations}
        onResetAll={handleResetAll}
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        theme={effectiveMode}
        onToggleTheme={handleToggleLightDark}
      />

      <main className="flex-1">
        {activeTab === 'fonts' && (
          <>
            <FilterBar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              selectedTags={selectedTags}
              onToggleTag={handleToggleTag}
              onClearFilters={handleClearFilters}
              categoryCounts={categoryCounts}
              filteredCount={filteredFonts.length}
              previewText={previewText}
              onPreviewTextChange={setPreviewText}
              globalSize={globalSize}
              onGlobalSizePreset={handleGlobalSizePreset}
              onResetAllSizes={handleResetAllSizes}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeStatusLabel={activeStatusLabel}
              hasCustomizations={hasCustomizations}
              onResetAll={handleResetAll}
              swatchFg={swatchFg}
              swatchBg={swatchBg}
              defaultFgHex={defaultFgHex}
              defaultBgHex={defaultBgHex}
              onSwatchFgChange={setSwatchFg}
              onSwatchBgChange={setSwatchBg}
              onSwapSwatchColors={handleSwapSwatchColors}
              onResetSwatchColors={handleResetSwatchColors}
            />

            <section
              className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10"
              aria-label="Font swatches"
            >
              {filteredFonts.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center rounded-[14px] border border-dashed px-6 py-20 text-center"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <Search
                    size={22}
                    strokeWidth={1.5}
                    style={{ color: 'var(--text-tertiary)' }}
                  />
                  <h2 className="mt-3 text-[16px] font-semibold">
                    No matching fonts
                  </h2>
                  <p
                    className="mt-1.5 max-w-sm text-[13.5px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Try another search term, category, or clear active filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="pressable mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--text-inverse)',
                    }}
                  >
                    <RotateCcw size={13} />
                    Reset filters
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredFonts.map((font, index) => (
                    <FontSwatch
                      key={font.id}
                      font={font}
                      viewMode="grid"
                      index={index}
                      size={getSwatchSize(font)}
                      weight={getSwatchWeight(font)}
                      onWeightChange={handleIndividualWeightChange}
                      onResetWeight={handleResetIndividualWeight}
                      displayText={previewText.trim() || font.sampleLine}
                      swatchFg={swatchFg}
                      swatchBg={swatchBg}
                      isApplied={appliedFontId === font.id}
                      onApplyToWebsite={handleApplyToWebsite}
                      isSaved={savedIds.includes(font.id)}
                      onToggleSave={handleToggleSave}
                      onOpenSpecimen={setSpecimenFont}
                      onCopyCss={handleCopyCss}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-3.5">
                  {filteredFonts.map((font, index) => (
                    <FontSwatch
                      key={font.id}
                      font={font}
                      viewMode="list"
                      index={index}
                      size={getSwatchSize(font)}
                      weight={getSwatchWeight(font)}
                      onWeightChange={handleIndividualWeightChange}
                      onResetWeight={handleResetIndividualWeight}
                      displayText={previewText.trim() || font.sampleLine}
                      swatchFg={swatchFg}
                      swatchBg={swatchBg}
                      isApplied={appliedFontId === font.id}
                      onApplyToWebsite={handleApplyToWebsite}
                      isSaved={savedIds.includes(font.id)}
                      onToggleSave={handleToggleSave}
                      onOpenSpecimen={setSpecimenFont}
                      onCopyCss={handleCopyCss}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'pairings' && (
          <PairingsView
            appliedFontId={appliedFontId}
            onApplyToWebsite={handleApplyToWebsite}
            onOpenSpecimen={setSpecimenFont}
            onNotify={notify}
          />
        )}

        {activeTab === 'colours' && (
          <ColoursView
            appliedPaletteId={appliedPaletteId}
            onApplyPalette={handleApplyPalette}
            onNotify={notify}
          />
        )}

        {activeTab === 'themes' && (
          <ThemesView
            appliedThemeId={appliedSiteThemeId}
            onApplyTheme={handleApplySiteTheme}
            onNotify={notify}
          />
        )}
      </main>

      {/* Minimal Footer */}
      <footer
        className="border-t"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--bg)',
        }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-7 text-[12.5px] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="ui-heading font-semibold" style={{ color: 'var(--text-primary)' }}>
              Form Archive
            </span>
            <span className="tabular-nums" style={{ color: 'var(--text-tertiary)' }}>
              {FONTS.length} fonts
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>
              Font: <strong style={{ color: 'var(--text-primary)' }}>{activeFontSummary}</strong>
            </span>
            {appliedPalette && (
              <span>
                Palette:{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {appliedPalette.name}
                </strong>
              </span>
            )}
            {hasCustomizations && (
              <button
                type="button"
                onClick={handleResetAll}
                className="cursor-pointer underline underline-offset-2 hover:opacity-75"
              >
                Reset
              </button>
            )}
            <a
              href="https://www.fontshare.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Fontshare
            </a>
            <a
              href="https://fonts.google.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Google Fonts
            </a>
          </div>
        </div>
      </footer>

      <SpecimenModal
        font={specimenFont}
        onClose={() => setSpecimenFont(null)}
        swatchFg={swatchFg}
        swatchBg={swatchBg}
        isApplied={Boolean(specimenFont && appliedFontId === specimenFont.id)}
        onApplyToWebsite={handleApplyToWebsite}
        isSaved={Boolean(specimenFont && savedIds.includes(specimenFont.id))}
        onToggleSave={handleToggleSave}
        onSelectFont={(font) => setSpecimenFont(font)}
        onNotify={notify}
        theme={effectiveMode}
        onToggleTheme={handleToggleLightDark}
      />

      <SavedDrawer
        open={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedFonts={savedFonts}
        onRemove={handleToggleSave}
        onClearAll={() => {
          setSavedIds([]);
          notify('Cleared saved shortlist');
        }}
        appliedFontId={appliedFontId}
        onApplyToWebsite={handleApplyToWebsite}
        onOpenSpecimen={setSpecimenFont}
        onNotify={notify}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
