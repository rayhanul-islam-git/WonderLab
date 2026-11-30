import {
  BookOpen,
  Cloud,
  CloudOff,
  Compass,
  FlaskConical,
  Hand,
  Languages,
  Moon,
  ShieldCheck,
  Sun,
  Trophy,
} from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { AVATARS, getRankForChild } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';
import type { NavSection } from '../types/wonderlab';
import { WonderLabLogo } from './WonderLabLogo';

export function Navbar() {
  const {
    theme,
    language,
    activeSection,
    isOnline,
    children,
    activeChildId,
    syncQueue,
    toggleTheme,
    toggleLanguage,
    setActiveSection,
    selectChild,
  } = useWonderLabStore();

  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0];
  const avatar = AVATARS.find((a) => a.id === activeChild.avatarId) ?? AVATARS[0];
  const rank = getRankForChild(activeChild.xp, activeChild.completedMissionIds.length);
  const unsyncedCount = syncQueue.filter((e) => !e.synced).length;

  const navItems: { id: NavSection; label: string; icon: typeof Compass }[] = [
    { id: 'universe', label: localize(language, UI_STRINGS.nav.universe), icon: Compass },
    { id: 'virtual-lab', label: localize(language, UI_STRINGS.nav.virtualLab), icon: FlaskConical },
    { id: 'real-lab', label: localize(language, UI_STRINGS.nav.realLab), icon: Hand },
    { id: 'missions', label: localize(language, UI_STRINGS.nav.missions), icon: Trophy },
    { id: 'journal', label: localize(language, UI_STRINGS.nav.journal), icon: BookOpen },
    { id: 'parent', label: localize(language, UI_STRINGS.nav.parent), icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setActiveSection('universe')}
          className="flex items-center gap-2.5 text-left transition-transform hover:scale-[1.02]"
        >
          <WonderLabLogo size={42} />
          <div>
            <div className="bg-gradient-to-r from-sky-600 via-indigo-600 to-emerald-600 bg-clip-text font-display text-xl font-bold leading-tight text-transparent dark:from-sky-400 dark:via-indigo-400 dark:to-emerald-400">
              {localize(language, UI_STRINGS.appName)}
            </div>
            <div className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              {localize(language, UI_STRINGS.tagline)}
            </div>
          </div>
        </button>

        {/* Right Controls: Child Switcher, Offline Badge, Language, Day/Night */}
        <div className="flex items-center gap-2">
          {/* Child Profile Switcher */}
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-900">
            <span className="text-lg" aria-hidden="true">
              {avatar.emoji}
            </span>
            <select
              aria-label="Select child profile"
              value={activeChild.id}
              onChange={(e) => selectChild(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-800 outline-none dark:text-slate-100"
            >
              {children.map((c) => (
                <option key={c.id} value={c.id} className="text-slate-900">
                  {c.displayName} ({c.ageGroup === 'explorer' ? '6–8' : '9–12'})
                </option>
              ))}
            </select>
            <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 md:inline">
              {rank.emoji} {activeChild.xp} {localize(language, UI_STRINGS.common.xp)}
            </span>
          </div>

          {/* Offline-First Indicator */}
          <div
            title={
              isOnline
                ? unsyncedCount > 0
                  ? `${unsyncedCount} queued`
                  : 'Offline Ready'
                : 'Offline Mode Active'
            }
            className={`hidden items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold lg:flex ${
              isOnline
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
            }`}
          >
            {isOnline ? <Cloud className="h-3.5 w-3.5" /> : <CloudOff className="h-3.5 w-3.5" />}
            <span>{localize(language, UI_STRINGS.common.offlineReady)}</span>
          </div>

          {/* Language Toggle (EN / বাংলা) */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Languages className="h-4 w-4 text-sky-500" />
            <span>{language === 'en' ? 'বাংলা' : 'EN'}</span>
          </button>

          {/* Day / Night Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Day and Night mode"
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
          >
            {theme === 'night' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline">{localize(language, UI_STRINGS.theme.day)}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-600" />
                <span className="hidden sm:inline">{localize(language, UI_STRINGS.theme.night)}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation Pills */}
      <nav className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 pb-2.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                active
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/25'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
