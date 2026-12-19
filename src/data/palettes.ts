import { ColorPalette, PaletteCategory } from '../types/font';

export const PALETTE_CATEGORIES: ('All' | PaletteCategory)[] = [
  'All',
  'Light',
  'Dark',
  'Warm',
  'Cool',
  'Vibrant',
];

export const PALETTES: ColorPalette[] = [
  {
    id: 'alabaster-ink',
    name: 'Alabaster Ink',
    category: 'Light',
    isDark: false,
    bg: '#f4f3ef',
    bgElevated: '#eceae3',
    surface: '#ffffff',
    surfaceHover: '#fbfaf7',
    surfaceMuted: '#f0eee8',
    border: '#e2dfd7',
    borderStrong: '#cbc6bc',
    textPrimary: '#141413',
    textSecondary: '#5c5b55',
    textTertiary: '#88867e',
    textInverse: '#f7f6f2',
    accent: '#141413',
    accentHover: '#2c2c29',
    signal: '#c84b28',
  },
  {
    id: 'studio-white',
    name: 'Studio White',
    category: 'Light',
    isDark: false,
    bg: '#f7f8fa',
    bgElevated: '#eef0f4',
    surface: '#ffffff',
    surfaceHover: '#fafbfc',
    surfaceMuted: '#f0f2f6',
    border: '#e3e6ec',
    borderStrong: '#c9ceda',
    textPrimary: '#111827',
    textSecondary: '#4b5563',
    textTertiary: '#7c8596',
    textInverse: '#ffffff',
    accent: '#1d4ed8',
    accentHover: '#1e40af',
    signal: '#1d4ed8',
  },
  {
    id: 'linen-espresso',
    name: 'Linen & Espresso',
    category: 'Warm',
    isDark: false,
    bg: '#f5efe6',
    bgElevated: '#ebe2d5',
    surface: '#fdfaf5',
    surfaceHover: '#f7f1e7',
    surfaceMuted: '#ede4d8',
    border: '#ded2c2',
    borderStrong: '#c5b49f',
    textPrimary: '#2b2118',
    textSecondary: '#665446',
    textTertiary: '#8f7b6a',
    textInverse: '#fdfaf5',
    accent: '#4a3222',
    accentHover: '#382519',
    signal: '#a44a2a',
  },
  {
    id: 'matcha-paper',
    name: 'Botanical Paper',
    category: 'Light',
    isDark: false,
    bg: '#f2f4ee',
    bgElevated: '#e6ebe0',
    surface: '#fbfcf9',
    surfaceHover: '#f4f7ef',
    surfaceMuted: '#e8eee1',
    border: '#d6dfd0',
    borderStrong: '#b8c6ae',
    textPrimary: '#1d2b1f',
    textSecondary: '#4d6150',
    textTertiary: '#778b7a',
    textInverse: '#fbfcf9',
    accent: '#2c5234',
    accentHover: '#224028',
    signal: '#2c5234',
  },
  {
    id: 'nordic-slate',
    name: 'Nordic Slate',
    category: 'Cool',
    isDark: false,
    bg: '#edf1f5',
    bgElevated: '#e2e8ef',
    surface: '#f9fbfd',
    surfaceHover: '#f1f5f9',
    surfaceMuted: '#e5ebf2',
    border: '#d3dce6',
    borderStrong: '#b5c2d1',
    textPrimary: '#152230',
    textSecondary: '#4a5e73',
    textTertiary: '#75889c',
    textInverse: '#f9fbfd',
    accent: '#1f4e79',
    accentHover: '#173b5c',
    signal: '#d96b27',
  },
  {
    id: 'sand-terracotta',
    name: 'Terracotta',
    category: 'Warm',
    isDark: false,
    bg: '#f7ece4',
    bgElevated: '#eeded2',
    surface: '#fff9f5',
    surfaceHover: '#faf1ea',
    surfaceMuted: '#f0e2d7',
    border: '#e2cdc0',
    borderStrong: '#ccaead',
    textPrimary: '#301d16',
    textSecondary: '#6b493c',
    textTertiary: '#997365',
    textInverse: '#fff9f5',
    accent: '#b4482a',
    accentHover: '#963b21',
    signal: '#b4482a',
  },
  {
    id: 'swiss-vermilion',
    name: 'Swiss Signal',
    category: 'Vibrant',
    isDark: false,
    bg: '#f4f4f2',
    bgElevated: '#eaeae7',
    surface: '#ffffff',
    surfaceHover: '#fafafa',
    surfaceMuted: '#ececea',
    border: '#dededb',
    borderStrong: '#bdbdb8',
    textPrimary: '#101010',
    textSecondary: '#52524f',
    textTertiary: '#7e7e7a',
    textInverse: '#ffffff',
    accent: '#d9381e',
    accentHover: '#b82c16',
    signal: '#d9381e',
  },
  {
    id: 'bauhaus-cobalt',
    name: 'Cobalt Print',
    category: 'Vibrant',
    isDark: false,
    bg: '#f3f2ed',
    bgElevated: '#e6e4db',
    surface: '#fcfbf8',
    surfaceHover: '#f5f4ee',
    surfaceMuted: '#e8e7de',
    border: '#d5d4c9',
    borderStrong: '#b4b2a4',
    textPrimary: '#11162a',
    textSecondary: '#444c69',
    textTertiary: '#727a96',
    textInverse: '#fcfbf8',
    accent: '#1847b8',
    accentHover: '#123691',
    signal: '#e0a800',
  },
  {
    id: 'dusty-rose',
    name: 'Rosewater',
    category: 'Warm',
    isDark: false,
    bg: '#f8eff0',
    bgElevated: '#f0e2e4',
    surface: '#fffafb',
    surfaceHover: '#fbf2f3',
    surfaceMuted: '#f2e5e7',
    border: '#e5cfd3',
    borderStrong: '#cfb0b6',
    textPrimary: '#2f1a1f',
    textSecondary: '#6b4750',
    textTertiary: '#99727c',
    textInverse: '#fffafb',
    accent: '#8a3548',
    accentHover: '#702939',
    signal: '#8a3548',
  },
  {
    id: 'ochre-press',
    name: 'Ochre Press',
    category: 'Warm',
    isDark: false,
    bg: '#f7f1de',
    bgElevated: '#ede4c8',
    surface: '#fffcf2',
    surfaceHover: '#faf4e2',
    surfaceMuted: '#f0e8cd',
    border: '#e0d4ad',
    borderStrong: '#c9b885',
    textPrimary: '#2a2210',
    textSecondary: '#635535',
    textTertiary: '#8f7f58',
    textInverse: '#fffcf2',
    accent: '#9a6b0e',
    accentHover: '#7d560a',
    signal: '#b84b1f',
  },
  {
    id: 'archive-obsidian',
    name: 'Obsidian',
    category: 'Dark',
    isDark: true,
    bg: '#111110',
    bgElevated: '#171715',
    surface: '#1b1b19',
    surfaceHover: '#22221f',
    surfaceMuted: '#252522',
    border: '#2d2d29',
    borderStrong: '#43433d',
    textPrimary: '#f4f3ef',
    textSecondary: '#a5a39b',
    textTertiary: '#77756d',
    textInverse: '#141413',
    accent: '#f4f3ef',
    accentHover: '#dedcd4',
    signal: '#ea6a44',
  },
  {
    id: 'blueprint-navy',
    name: 'Blueprint',
    category: 'Cool',
    isDark: true,
    bg: '#0c1f3f',
    bgElevated: '#102850',
    surface: '#132f5c',
    surfaceHover: '#19396d',
    surfaceMuted: '#1a3b70',
    border: '#244a84',
    borderStrong: '#3862a4',
    textPrimary: '#f0f5fc',
    textSecondary: '#b2c8e8',
    textTertiary: '#7c9bc7',
    textInverse: '#0c1f3f',
    accent: '#e8f1ff',
    accentHover: '#cfe2ff',
    signal: '#f4b942',
  },
  {
    id: 'forest-night',
    name: 'Deep Forest',
    category: 'Dark',
    isDark: true,
    bg: '#111a15',
    bgElevated: '#17231c',
    surface: '#1b2921',
    surfaceHover: '#213329',
    surfaceMuted: '#23352b',
    border: '#2c4135',
    borderStrong: '#3f5c4b',
    textPrimary: '#ebf2ec',
    textSecondary: '#a4b9a8',
    textTertiary: '#748d79',
    textInverse: '#111a15',
    accent: '#a9d6a0',
    accentHover: '#92c787',
    signal: '#e5a952',
  },
  {
    id: 'charcoal-brass',
    name: 'Charcoal & Brass',
    category: 'Dark',
    isDark: true,
    bg: '#161514',
    bgElevated: '#1f1d1b',
    surface: '#23211e',
    surfaceHover: '#2b2824',
    surfaceMuted: '#2c2925',
    border: '#38342e',
    borderStrong: '#524b42',
    textPrimary: '#f3ede2',
    textSecondary: '#b8ae9e',
    textTertiary: '#857b6c',
    textInverse: '#161514',
    accent: '#d4a84f',
    accentHover: '#c4963c',
    signal: '#d4a84f',
  },
  {
    id: 'midnight-plum',
    name: 'Plum Night',
    category: 'Dark',
    isDark: true,
    bg: '#17111a',
    bgElevated: '#211826',
    surface: '#261c2c',
    surfaceHover: '#2f2336',
    surfaceMuted: '#312438',
    border: '#3f2e47',
    borderStrong: '#584163',
    textPrimary: '#f5eef7',
    textSecondary: '#baa8c2',
    textTertiary: '#8a7694',
    textInverse: '#17111a',
    accent: '#e2a3bd',
    accentHover: '#d68cac',
    signal: '#e2a3bd',
  },
  {
    id: 'electric-indigo',
    name: 'Graphite Teal',
    category: 'Cool',
    isDark: true,
    bg: '#0f171a',
    bgElevated: '#142024',
    surface: '#19272c',
    surfaceHover: '#1f3036',
    surfaceMuted: '#213339',
    border: '#2c424a',
    borderStrong: '#405e69',
    textPrimary: '#ebf4f6',
    textSecondary: '#9fb8be',
    textTertiary: '#6f8c94',
    textInverse: '#0f171a',
    accent: '#4cc3c7',
    accentHover: '#3eb0b4',
    signal: '#4cc3c7',
  },
  {
    id: 'acid-lime',
    name: 'Carbon & Lime',
    category: 'Vibrant',
    isDark: true,
    bg: '#111210',
    bgElevated: '#181a16',
    surface: '#1c1e1a',
    surfaceHover: '#242721',
    surfaceMuted: '#252822',
    border: '#31352d',
    borderStrong: '#464d40',
    textPrimary: '#f3f5ef',
    textSecondary: '#a9afa0',
    textTertiary: '#7c8273',
    textInverse: '#111210',
    accent: '#c8f04a',
    accentHover: '#b8e038',
    signal: '#c8f04a',
  },
  {
    id: 'vermilion-poster',
    name: 'Vermilion Paper',
    category: 'Vibrant',
    isDark: false,
    bg: '#fbf2e8',
    bgElevated: '#f2e4d3',
    surface: '#fffaf4',
    surfaceHover: '#faf0e4',
    surfaceMuted: '#f3e5d4',
    border: '#e5d1bc',
    borderStrong: '#ccaead',
    textPrimary: '#1a1410',
    textSecondary: '#614f43',
    textTertiary: '#8f7a6c',
    textInverse: '#fffaf4',
    accent: '#e04f26',
    accentHover: '#c43e18',
    signal: '#e04f26',
  },
];

export const PALETTE_CSS_VARS = [
  '--bg',
  '--bg-elevated',
  '--surface',
  '--surface-hover',
  '--surface-header',
  '--surface-muted',
  '--border',
  '--border-strong',
  '--border-focus',
  '--text-primary',
  '--text-secondary',
  '--text-tertiary',
  '--text-inverse',
  '--accent',
  '--accent-hover',
  '--accent-soft',
  '--signal-active',
  '--shadow-card',
  '--shadow-card-hover',
];

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function getContrastRatio(hexA: string, hexB: string): number | null {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return null;

  const luminance = ([r, g, b]: [number, number, number]) => {
    const mapped = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * mapped[0] + 0.7152 * mapped[1] + 0.0722 * mapped[2];
  };

  const l1 = luminance(rgbA);
  const l2 = luminance(rgbB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getWcagLabel(ratio: number): 'AAA' | 'AA' | 'AA Large' | 'Low' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Low';
}

export function applyPaletteToRoot(palette: ColorPalette): void {
  const root = document.documentElement;
  const bgRgb = hexToRgb(palette.bg) ?? [244, 243, 239];
  const inkRgb = hexToRgb(palette.textPrimary) ?? [20, 20, 19];

  root.setAttribute('data-theme', palette.isDark ? 'dark' : 'light');
  root.style.setProperty('--bg', palette.bg);
  root.style.setProperty('--bg-elevated', palette.bgElevated);
  root.style.setProperty('--surface', palette.surface);
  root.style.setProperty('--surface-hover', palette.surfaceHover);
  root.style.setProperty(
    '--surface-header',
    `rgba(${bgRgb[0]}, ${bgRgb[1]}, ${bgRgb[2]}, 0.9)`
  );
  root.style.setProperty('--surface-muted', palette.surfaceMuted);
  root.style.setProperty('--border', palette.border);
  root.style.setProperty('--border-strong', palette.borderStrong);
  root.style.setProperty('--border-focus', palette.accent);
  root.style.setProperty('--text-primary', palette.textPrimary);
  root.style.setProperty('--text-secondary', palette.textSecondary);
  root.style.setProperty('--text-tertiary', palette.textTertiary);
  root.style.setProperty('--text-inverse', palette.textInverse);
  root.style.setProperty('--accent', palette.accent);
  root.style.setProperty('--accent-hover', palette.accentHover);
  root.style.setProperty(
    '--accent-soft',
    `rgba(${inkRgb[0]}, ${inkRgb[1]}, ${inkRgb[2]}, ${palette.isDark ? 0.1 : 0.065})`
  );
  root.style.setProperty('--signal-active', palette.signal);
  root.style.setProperty(
    '--shadow-card',
    palette.isDark ? '0 1px 2px rgba(0, 0, 0, 0.35)' : '0 1px 2px rgba(20, 20, 19, 0.03)'
  );
  root.style.setProperty(
    '--shadow-card-hover',
    palette.isDark
      ? '0 12px 32px -12px rgba(0, 0, 0, 0.55)'
      : '0 8px 24px -10px rgba(20, 20, 19, 0.09)'
  );
}

export function clearPaletteFromRoot(): void {
  const root = document.documentElement;
  for (const name of PALETTE_CSS_VARS) {
    root.style.removeProperty(name);
  }
}

export function getPaletteById(id: string | null): ColorPalette | undefined {
  if (!id) return undefined;
  return PALETTES.find((p) => p.id === id);
}

export function buildPaletteCss(palette: ColorPalette): string {
  return `:root {
  --bg: ${palette.bg};
  --surface: ${palette.surface};
  --border: ${palette.border};
  --text-primary: ${palette.textPrimary};
  --text-secondary: ${palette.textSecondary};
  --accent: ${palette.accent};
}`;
}
