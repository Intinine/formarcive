import { useEffect, useRef } from 'react';
import { Bookmark, Moon, RotateCcw, Search, Sun, X } from 'lucide-react';
import { NavTab } from '../types/font';

interface NavbarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalFonts: number;
  activeStatusLabel: string | null;
  hasCustomizations: boolean;
  onResetAll: () => void;
  savedCount: number;
  onOpenSaved: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  totalFonts,
  activeStatusLabel,
  hasCustomizations,
  onResetAll,
  savedCount,
  onOpenSaved,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (e.key === '/' && !isEditing) {
        e.preventDefault();
        if (activeTab !== 'fonts') onTabChange('fonts');
        requestAnimationFrame(() => searchInputRef.current?.focus());
      }
      if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, onTabChange]);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'fonts', label: 'Fonts' },
    { id: 'pairings', label: 'Pairings' },
    { id: 'colours', label: 'Colours' },
    { id: 'themes', label: 'Themes' },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--surface-header)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-10">
        {/* Left: Brand + Nav */}
        <div className="flex min-w-0 shrink-0 items-center gap-3 sm:gap-4 lg:gap-6">
          <button
            type="button"
            onClick={() => onTabChange('fonts')}
            className="pressable group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            aria-label="Form Archive home"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-[6px] text-[13px] font-bold tracking-tight transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--text-inverse)',
              }}
            >
              Aa
            </span>
            <span className="ui-heading hidden whitespace-nowrap text-[13.5px] font-semibold tracking-[-0.01em] xl:inline">
              Form Archive
            </span>
          </button>

          <nav
            className="flex shrink-0 items-center gap-0.5 sm:gap-1"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className="pressable shrink-0 cursor-pointer rounded-full px-2 py-1.5 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] sm:px-3 sm:text-[13px]"
                  style={{
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Center: Search (tablet/desktop) */}
        <div className="hidden min-w-[160px] max-w-[300px] flex-1 lg:block">
          <div className="relative flex items-center">
            <Search
              size={14}
              strokeWidth={1.75}
              className="pointer-events-none absolute left-3"
              style={{ color: 'var(--text-tertiary)' }}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                if (activeTab !== 'fonts') onTabChange('fonts');
                onSearchChange(e.target.value);
              }}
              placeholder={`Search ${totalFonts} fonts...`}
              aria-label="Search fonts"
              className="h-9 w-full rounded-full border pl-9 pr-12 text-[13px] transition-colors placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-focus)] focus:outline-none"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--accent-soft)]"
                style={{ color: 'var(--text-secondary)' }}
                aria-label="Clear search"
              >
                <X size={12} strokeWidth={2} />
              </button>
            ) : (
              <kbd
                className="pointer-events-none absolute right-2.5 rounded border px-1.5 py-0.5 text-[10px] font-medium tabular-nums"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--text-tertiary)',
                  backgroundColor: 'var(--surface-muted)',
                }}
              >
                /
              </kbd>
            )}
          </div>
        </div>

        {/* Right: Active Pill, Light/Dark Toggle, Saved */}
        <div className="flex shrink-0 items-center gap-2">
          {hasCustomizations && activeStatusLabel && (
            <div
              className="hidden items-center gap-1.5 rounded-full border py-1 pl-2.5 pr-1 text-[12px] xl:flex"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--signal-active)' }}
                aria-hidden="true"
              />
              <span
                className="max-w-[170px] truncate font-medium"
                style={{ color: 'var(--text-primary)' }}
                title={activeStatusLabel}
              >
                {activeStatusLabel}
              </span>
              <button
                type="button"
                onClick={onResetAll}
                className="pressable ml-0.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--accent-soft)]"
                style={{ color: 'var(--text-secondary)' }}
                aria-label="Reset website styling to default"
                title="Reset to default"
              >
                <RotateCcw size={11} strokeWidth={2} />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="pressable flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon size={15} strokeWidth={1.75} />
            ) : (
              <Sun size={15} strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="pressable flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--text-inverse)',
            }}
            aria-label={`Saved fonts (${savedCount})`}
          >
            <Bookmark
              size={13}
              strokeWidth={2}
              fill={savedCount > 0 ? 'currentColor' : 'none'}
            />
            <span className="hidden sm:inline">Saved</span>
            <span className="tabular-nums opacity-85">{savedCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
