import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Check } from 'lucide-react';
import { EU_LANGUAGES, EuLangCode, StudioTranslations } from '../i18n/translations.js';

interface StudioTopBarProps {
  lang: EuLangCode;
  onChangeLang: (lang: EuLangCode) => void;
  t: StudioTranslations;
  onNavigateSection: (sectionId: string) => void;
}

export function StudioTopBar({
  lang,
  onChangeLang,
  t,
  onNavigateSection,
}: StudioTopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const currentLang = EU_LANGUAGES.find((l) => l.code === lang) ?? EU_LANGUAGES[0];

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="shrink-0 h-14 px-4 sm:px-6 lg:px-8 border-b border-blue-950/80 bg-[#040812] flex items-center justify-between gap-4 sm:gap-8 relative z-30">
      {/* Zone 1: Single-line Brand Wordmark */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onNavigateSection('section-product');
        }}
        className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md px-1 -ml-1"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="5"
            fill="#0A1630"
            stroke="#3B82F6"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="4.25" fill="#2563EB" />
          <circle cx="12" cy="12" r="1.5" fill="#EFF6FF" />
        </svg>
        <span>{t.brandTitle}</span>
      </a>

      {/* Zone 2: Clean Single-Line Studio Step Links */}
      <nav
        aria-label="Studio sections"
        className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigateSection('section-product')}
          className="hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-blue-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm cursor-pointer"
        >
          {t.navProduct}
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('section-atmosphere')}
          className="hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-blue-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm cursor-pointer"
        >
          {t.navAtmosphere}
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection('section-stage')}
          className="hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-blue-500/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm cursor-pointer"
        >
          {t.navStage}
        </button>
      </nav>

      {/* Zone 3: EU Language Selector */}
      <div className="relative shrink-0" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          aria-label={`${t.euLanguageLabel}: ${currentLang.nativeName}`}
          data-testid="eu-language-button"
          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg bg-[#091224] hover:bg-[#0E1A33] border border-blue-800/50 hover:border-blue-500/70 text-xs sm:text-sm font-medium text-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
        >
          <Globe className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-blue-300 font-semibold">
            {currentLang.shortLabel}
          </span>
          <span className="hidden sm:inline text-slate-200">{currentLang.nativeName}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
              menuOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {menuOpen && (
          <div
            role="listbox"
            aria-label={t.euLanguageLabel}
            className="absolute right-0 mt-2 w-60 rounded-xl bg-[#070E1D] border border-blue-800/50 shadow-2xl shadow-black/80 py-1.5 z-50"
          >
            <div className="px-3.5 py-1.5 border-b border-blue-950/80 flex items-center justify-between text-[11px] font-medium text-slate-400">
              <span>{t.euLanguageLabel}</span>
              <span className="font-mono text-blue-400">{t.euBadge}</span>
            </div>
            <div className="py-1 max-h-[460px] overflow-y-auto">
              {EU_LANGUAGES.map((item) => {
                const isActive = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => {
                      onChangeLang(item.code);
                      setMenuOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-600/20 text-white'
                        : 'text-slate-300 hover:bg-[#0D1930] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold w-6 shrink-0 ${
                          isActive ? 'text-blue-400' : 'text-slate-500'
                        }`}
                      >
                        {item.shortLabel}
                      </span>
                      <div className="truncate">
                        <div className="font-medium leading-tight">{item.nativeName}</div>
                        <div className="text-[11px] text-slate-500 leading-tight">
                          {item.countryHint}
                        </div>
                      </div>
                    </div>
                    {isActive && (
                      <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
