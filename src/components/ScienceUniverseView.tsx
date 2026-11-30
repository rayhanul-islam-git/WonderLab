import { useState } from 'react';
import { ArrowRight, CheckCircle2, Hand, Lock, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { getRankForChild, LABS } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';
import { ScienceHub3D } from './three/ScienceHub3D';
import { speakText, stopSpeaking } from '../services/speechService';

export function ScienceUniverseView() {
  const { theme, language, children, activeChildId, parent, openLab } = useWonderLabStore();
  const [speaking, setSpeaking] = useState(false);

  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0];
  const rank = getRankForChild(activeChild.xp, activeChild.completedMissionIds.length);
  const isExplorer = activeChild.ageGroup === 'explorer';

  const greetingText = localize(
    language,
    isExplorer ? UI_STRINGS.hub.mascotGreetingExplorer : UI_STRINGS.hub.mascotGreetingJunior
  );

  const handleVoice = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      speakText(greetingText, language, () => setSpeaking(false));
    }
  };

  return (
    <div className="space-y-6">
      {/* Mascot & Greeting Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-200/70 bg-gradient-to-r from-sky-50 via-indigo-50 to-emerald-50 p-5 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-indigo-950/50 dark:to-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-3xl shadow-lg">
              🧑‍🔬
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {rank.emoji} {localize(language, rank.title)}
                </span>
                <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  {localize(language, UI_STRINGS.ageGroups[activeChild.ageGroup])}
                </span>
              </div>
              <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {localize(language, UI_STRINGS.hub.welcome)}, {activeChild.displayName}!
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                {greetingText}
              </p>
            </div>
          </div>

          {parent.allowVoiceNarration && (
            <button
              type="button"
              onClick={handleVoice}
              className="flex shrink-0 items-center justify-center gap-2 self-start rounded-2xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-sky-700 sm:self-center"
            >
              {speaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>
                {speaking
                  ? localize(language, UI_STRINGS.common.stopListening)
                  : localize(language, UI_STRINGS.common.listen)}
              </span>
            </button>
          )}
        </div>
      </section>

      {/* Interactive 3D Science Universe Hub */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            🌌 {localize(language, UI_STRINGS.nav.universe)} (3D)
          </h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {localize(language, UI_STRINGS.hub.selectLabPrompt)}
          </span>
        </div>
        <ScienceHub3D
          theme={theme}
          language={language}
          completedLabIds={activeChild.completedLabIds}
          onSelectLab={(labId) => openLab(labId, 'virtual-lab')}
        />
      </section>

      {/* 3 MVP Laboratory Cards */}
      <section className="grid gap-5 md:grid-cols-3">
        {LABS.map((lab) => {
          const virtualDone = activeChild.completedLabIds.includes(lab.id);
          const realDone = activeChild.completedRealLabIds.includes(lab.id);
          return (
            <div
              key={lab.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${lab.color} text-3xl shadow-md`}
                  >
                    {lab.emoji}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {localize(language, lab.zoneName)}
                    </span>
                    {virtualDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {localize(language, UI_STRINGS.common.completed)}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {localize(language, lab.title)}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {localize(language, lab.tagline)}
                </p>

                <ul className="mt-3 space-y-1">
                  {lab.learningObjectives.slice(0, isExplorer ? 2 : 3).map((obj, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400"
                    >
                      <span className="mt-0.5 text-sky-500">•</span>
                      <span>{localize(language, obj)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => openLab(lab.id, 'virtual-lab')}
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r ${lab.color} px-4 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110`}
                >
                  <span>{localize(language, UI_STRINGS.common.startExperiment)}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openLab(lab.id, 'real-lab')}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Hand className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    {localize(language, UI_STRINGS.nav.realLab)} {realDone ? '✓' : ''}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Phase 2 Expansion Preview */}
      <section className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/50">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300">
            <Lock className="h-4 w-4 text-indigo-500" />
            <span>{localize(language, UI_STRINGS.hub.comingSoonPhase2)}</span>
          </div>
          <div className="flex gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="rounded-xl bg-white px-3 py-1 dark:bg-slate-800">🪐 Solar System</span>
            <span className="rounded-xl bg-white px-3 py-1 dark:bg-slate-800">🧲 Magnetism</span>
            <span className="rounded-xl bg-white px-3 py-1 dark:bg-slate-800">🍎 Gravity</span>
          </div>
        </div>
      </section>
    </div>
  );
}
