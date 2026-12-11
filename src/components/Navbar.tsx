import { Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import { UI } from '../data/uiStrings';
import { ExplorerProgress, Language, NavSection } from '../types/nova';
import { getExplorerRank } from '../utils/progression';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  progress: ExplorerProgress;
  lang: Language;
}

const NAV_ITEMS: { id: NavSection; label: { ru: string; en: string } }[] = [
  { id: 'campaign', label: UI.nav.campaign },
  { id: 'signals', label: UI.nav.signals },
  { id: 'decoder', label: UI.nav.decoder },
  { id: 'worlds', label: UI.nav.worlds },
  { id: 'archive', label: UI.nav.archive },
];

export function NovaLogoMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="14" cy="14" r="11.5" stroke="url(#novaGrad)" strokeWidth="1.5" strokeOpacity="0.85" />
      <path d="M14 4.5L19.5 14L14 23.5L8.5 14L14 4.5Z" stroke="#22D3EE" strokeWidth="1.5" />
      <circle cx="14" cy="14" r="2.2" fill="#22D3EE" />
      <defs>
        <linearGradient id="novaGrad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22D3EE" />
          <stop offset="0.5" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Navbar({ activeSection, onNavigate, progress, lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const rank = getExplorerRank(progress.xp);

  const handleSelect = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#05070D]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          aria-label="NOVA//UNKNOWN"
        >
          <NovaLogoMark />
          <span className="font-display text-lg font-bold tracking-wider text-slate-50 whitespace-nowrap shrink-0">
            NOVA<span className="text-cyan-400">//</span>UNKNOWN
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                  isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-slate-50'
                }`}
              >
                {item.label[lang]}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Profile Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('profile')}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeSection === 'profile'
                ? 'border-cyan-400/70 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_-4px_rgba(34,211,238,0.4)]'
                : 'border-cyan-500/25 bg-slate-900/80 text-slate-100 hover:border-cyan-400/50 hover:bg-slate-800/80'
            }`}
          >
            <User className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
            <span className="font-mono">
              {UI.nav.levelShort[lang]}
              {rank.level}
            </span>
            <span className="hidden sm:inline text-slate-400">·</span>
            <span className="hidden sm:inline max-w-[130px] truncate">{progress.explorerName}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 min-h-[40px] min-w-[40px]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-cyan-500/15 bg-[#070B14]/95 px-4 py-3 backdrop-blur-xl"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {[
              { id: 'home' as NavSection, label: UI.nav.overview },
              ...NAV_ITEMS,
              { id: 'daily' as NavSection, label: UI.nav.daily },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium min-h-[44px] transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/30'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  {isActive && (
                    <span className="font-mono text-xs text-cyan-400">{UI.nav.active[lang]}</span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
