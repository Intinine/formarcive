# Form Archive

> Temporary README — project is actively in progress.

A minimal web archive for previewing and applying free-to-use fonts, font pairings, colour palettes, and combined themes.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Lucide Icons

## Sections

- **Fonts** — 85 free fonts (Fontshare, Google Fonts, Nerd Fonts, GitHub-hosted) with category/tag filters, search, Grid/List view toggle, per-swatch weight sliders, foreground/background colour picker, specimen modal, and `Apply to this website`.
- **Pairings** — 10 heading/body font pairings with role swap and CSS import copy.
- **Colours** — 18 5-colour palettes with contrast readouts, click-to-copy hex values, and `Apply to this website`.
- **Themes** — 14 font + colour theme presets with isolated mini previews and `Apply to this website`.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Notes

- No GitHub Actions are configured; this repository is used for backups and version control.
