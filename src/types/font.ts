export type FontCategory =
  | 'Sans'
  | 'Serif'
  | 'Slab'
  | 'Display'
  | 'Monospace'
  | 'Script';

export type FontTag =
  | 'Modern'
  | 'Geometric'
  | 'Editorial'
  | 'Grotesk'
  | 'Humanist'
  | 'Condensed'
  | 'Friendly'
  | 'Sharp'
  | 'Variable'
  | 'Retro'
  | 'Coding'
  | 'Pixel';

export type FontSource = 'Fontshare' | 'Google Fonts' | 'Nerd Fonts' | 'GitHub';

export interface FontItem {
  id: string;
  name: string;
  cssFamily: string;
  fallback: string;
  category: FontCategory;
  tags: FontTag[];
  foundry: string;
  source: FontSource;
  weights: number[];
  hasItalic: boolean;
  isVariable: boolean;
  popularity: number;
  releasedYear: number;
  defaultSize: number;
  defaultWeight: number;
  sampleLine: string;
  description: string;
  recommendedPairId: string;
  sourceUrl: string;
  embedHref: string;
}

export interface FontPairing {
  id: string;
  title: string;
  label: string;
  headingId: string;
  bodyId: string;
  kicker: string;
  headline: string;
  excerpt: string;
}

export type PaletteCategory = 'Light' | 'Dark' | 'Warm' | 'Cool' | 'Vibrant';

export interface ColorPalette {
  id: string;
  name: string;
  category: PaletteCategory;
  isDark: boolean;
  bg: string;
  bgElevated: string;
  surface: string;
  surfaceHover: string;
  surfaceMuted: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  accent: string;
  accentHover: string;
  signal: string;
}

export interface SiteTheme {
  id: string;
  name: string;
  paletteId: string;
  headingFontId: string;
  bodyFontId: string;
  monoFontId: string;
  sampleTitle: string;
  sampleBody: string;
  tag: string;
}

export type SortOption = 'popular' | 'new' | 'alpha' | 'weights';
export type ViewMode = 'grid' | 'list';
export type NavTab = 'fonts' | 'pairings' | 'colours' | 'themes';
