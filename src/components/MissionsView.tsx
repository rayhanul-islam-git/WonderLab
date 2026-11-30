import { CheckCircle2, Circle, Sparkles, Trophy } from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { BADGES, getRankForChild, MISSIONS, RANKS } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';

export function MissionsView() {
  const { language, children, activeChildId, openLab, setActiveSection } = useWonderLabStore();
  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0];
  const currentRank = getRankForChild(activeChild.xp, activeChild.completedMissionIds.length);
  const nextRank = RANKS.find((r) => r.level === currentRank.level + 1);

  const xpPercent = nextRank
    ? Math.min(
        100,
        Math.round(((activeChild.xp - currentRank.minXp) / Math.max(1, nextRank.minXp - currentRank.minXp)) * 100)
      )
    : 100;

  return (
    <div className="space-y-6">
      {/* Rank & XP Progression Banner */}
      <section className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 p-6 dark:border-amber-500/30 dark:from-slate-900 dark:via-amber-950/30 dark:to-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-3xl shadow-md">
              {currentRank.emoji}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                {localize(language, UI_STRINGS.common.level)} {currentRank.level} / 5
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {localize(language, currentRank.title)}
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {activeChild.xp} {localize(language, UI_STRINGS.common.xp)} •{' '}
                {activeChild.completedMissionIds.length} / {MISSIONS.length}{' '}
                {localize(language, UI_STRINGS.nav.missions)}
              </p>
            </div>
          </div>

          <div className="w-full max-w-xs">
            <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>{localize(language, currentRank.title)}</span>
              <span>{nextRank ? localize(language, nextRank.title) : 'MAX 🏆'}</span>
            </div>
            <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-amber-200/70 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Badges Showcase */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
          <Trophy className="h-5 w-5 text-amber-500" />
          <span>{language === 'bn' ? 'বিজ্ঞানী ব্যাজসমূহ' : 'Scientist Badges'}</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {BADGES.map((badge) => {
            const earned = activeChild.earnedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-3xl border p-4 text-center transition ${
                  earned
                    ? 'border-amber-300 bg-white shadow-md dark:border-amber-500/40 dark:bg-slate-900'
                    : 'border-slate-200 bg-slate-50/70 opacity-60 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${
                    earned ? `bg-gradient-to-br ${badge.color} shadow-md` : 'bg-slate-200 grayscale dark:bg-slate-800'
                  }`}
                >
                  {badge.icon}
                </div>
                <div className="mt-3 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {localize(language, badge.title)}
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {localize(language, badge.description)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Board */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
          <Sparkles className="h-5 w-5 text-sky-500" />
          <span>{localize(language, UI_STRINGS.nav.missions)}</span>
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {MISSIONS.map((m) => {
            const done = activeChild.completedMissionIds.includes(m.id);
            return (
              <div
                key={m.id}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start gap-3">
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {localize(language, m.title)}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {localize(language, m.description)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                    +{m.rewardXp} XP
                  </span>
                  {!done && (
                    <button
                      type="button"
                      onClick={() => {
                        if (m.type === 'journal') setActiveSection('journal');
                        else if (m.labId !== 'any') openLab(m.labId, m.type === 'real' ? 'real-lab' : 'virtual-lab');
                        else setActiveSection('virtual-lab');
                      }}
                      className="text-xs font-bold text-sky-600 hover:underline dark:text-sky-400"
                    >
                      {language === 'bn' ? 'শুরু করো →' : 'Go →'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
