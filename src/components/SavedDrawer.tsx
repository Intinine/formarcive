import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Trash2,
  Type,
  X,
} from 'lucide-react';
import {
  buildCombinedLinkTag,
  buildCssVariablesSnippet,
  buildFontFamilyCss,
} from '../data/fonts';
import { FontItem } from '../types/font';

interface SavedDrawerProps {
  open: boolean;
  onClose: () => void;
  savedFonts: FontItem[];
  onRemove: (fontId: string) => void;
  onClearAll: () => void;
  appliedFontId: string | null;
  onApplyToWebsite: (font: FontItem) => void;
  onOpenSpecimen: (font: FontItem) => void;
  onNotify: (msg: string) => void;
}

export function SavedDrawer({
  open,
  onClose,
  savedFonts,
  onRemove,
  onClearAll,
  appliedFontId,
  onApplyToWebsite,
  onOpenSpecimen,
  onNotify,
}: SavedDrawerProps) {
  const [copiedMode, setCopiedMode] = useState<'link' | 'vars' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copySnippet = async (mode: 'link' | 'vars') => {
    const content =
      mode === 'link'
        ? buildCombinedLinkTag(savedFonts)
        : buildCssVariablesSnippet(savedFonts);
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMode(mode);
      onNotify(
        mode === 'link'
          ? 'Copied combined <link> embed tags'
          : 'Copied CSS custom properties'
      );
      setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      onNotify('Could not access clipboard');
    }
  };

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: 'rgba(12, 12, 11, 0.45)', backdropFilter: 'blur(3px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved fonts shortlist"
    >
      <aside
        className="drawer-enter flex h-full w-full max-w-md flex-col border-l"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-modal)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center gap-2">
            <Bookmark size={15} strokeWidth={2} />
            <h2 className="text-[15px] font-semibold">Saved Fonts</h2>
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums"
              style={{
                backgroundColor: 'var(--surface-muted)',
                color: 'var(--text-secondary)',
              }}
            >
              {savedFonts.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {savedFonts.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="cursor-pointer text-[12px] font-medium hover:underline"
                style={{ color: 'var(--text-tertiary)' }}
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="pressable flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border"
              style={{ borderColor: 'var(--border)' }}
              aria-label="Close saved drawer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {savedFonts.length === 0 ? (
            <div
              className="flex h-full flex-col items-center justify-center rounded-[12px] border border-dashed px-6 py-14 text-center"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <Bookmark
                size={24}
                strokeWidth={1.5}
                style={{ color: 'var(--text-tertiary)' }}
              />
              <p className="mt-3 text-[14px] font-medium">No saved fonts yet</p>
              <p
                className="mt-1 max-w-xs text-[13px] leading-[1.5]"
                style={{ color: 'var(--text-tertiary)' }}
              >
                Bookmark swatches while browsing to collect a shortlist and copy
                their combined embed tags.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {savedFonts.map((font) => {
                const isApplied = appliedFontId === font.id;
                return (
                  <div
                    key={font.id}
                    className="rounded-[12px] border p-4"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: isApplied ? 'var(--text-primary)' : 'var(--border)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenSpecimen(font);
                        }}
                        className="cursor-pointer text-left"
                      >
                        <p className="text-[14px] font-semibold hover:underline">
                          {font.name}
                        </p>
                        <p
                          className="text-[11.5px]"
                          style={{ color: 'var(--text-tertiary)' }}
                        >
                          {font.category} · {font.source}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(font.id)}
                        className="pressable flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--accent-soft)]"
                        style={{ color: 'var(--text-tertiary)' }}
                        aria-label={`Remove ${font.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    <p
                      className="specimen-isolated mt-3 truncate text-[22px] leading-tight"
                      style={{
                        fontFamily: buildFontFamilyCss(font),
                        fontWeight: font.defaultWeight,
                      }}
                    >
                      {font.sampleLine}
                    </p>

                    <button
                      type="button"
                      onClick={() => onApplyToWebsite(font)}
                      className="pressable mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium"
                      style={{
                        backgroundColor: isApplied ? 'var(--text-primary)' : 'transparent',
                        borderColor: isApplied
                          ? 'var(--text-primary)'
                          : 'var(--border-strong)',
                        color: isApplied ? 'var(--text-inverse)' : 'var(--text-primary)',
                      }}
                    >
                      {isApplied ? <Check size={11} strokeWidth={2.5} /> : <Type size={11} />}
                      {isApplied ? 'Applied to website' : 'Apply to this website'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {savedFonts.length > 0 && (
          <div
            className="border-t p-5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="mb-3 text-[12px]"
              style={{ color: 'var(--text-secondary)' }}
            >
              Export all {savedFonts.length} selected{' '}
              {savedFonts.length === 1 ? 'family' : 'families'} in one snippet:
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => copySnippet('link')}
                className="pressable flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2.5 text-[12.5px] font-medium"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--text-inverse)',
                }}
              >
                {copiedMode === 'link' ? (
                  <Check size={13} strokeWidth={2.5} />
                ) : (
                  <Copy size={13} />
                )}
                {copiedMode === 'link'
                  ? 'Copied HTML <link> tags'
                  : 'Copy HTML <link> tags'}
              </button>
              <button
                type="button"
                onClick={() => copySnippet('vars')}
                className="pressable flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border py-2.5 text-[12.5px] font-medium"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {copiedMode === 'vars' ? (
                  <Check size={13} strokeWidth={2.5} />
                ) : (
                  <Copy size={13} />
                )}
                {copiedMode === 'vars'
                  ? 'Copied CSS variables'
                  : 'Copy :root CSS variables'}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
