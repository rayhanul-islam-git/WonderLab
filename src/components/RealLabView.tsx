import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { getLabById, LABS } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';

export function RealLabView() {
  const {
    language,
    activeLabId,
    children,
    activeChildId,
    parent,
    openLab,
    approveRealLab,
    completeRealLab,
  } = useWonderLabStore();

  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0];
  const lab = getLabById(activeLabId);
  const activity = lab.realActivity;

  const isApproved =
    !activity.adultSupervisionRequired || activeChild.approvedRealLabIds.includes(lab.id);
  const isCompleted = activeChild.completedRealLabIds.includes(lab.id);

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [checkedMaterials, setCheckedMaterials] = useState<number[]>([]);

  const handleApprove = () => {
    if (pinInput.trim() === parent.pin) {
      approveRealLab(activeChild.id, lab.id);
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Prohibited Safety Guarantee */}
      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 dark:border-emerald-500/30 dark:from-slate-900 dark:to-emerald-950/40">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          🧤 {localize(language, UI_STRINGS.realLab.title)}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {localize(language, UI_STRINGS.realLab.subtitle)}
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white/80 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:bg-slate-900/80 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{localize(language, UI_STRINGS.realLab.prohibitedBanner)}</span>
        </div>
      </div>

      {/* Lab Picker */}
      <div className="flex flex-wrap gap-2">
        {LABS.map((item) => {
          const done = activeChild.completedRealLabIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                openLab(item.id, 'real-lab');
                setCheckedMaterials([]);
              }}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition ${
                item.id === activeLabId
                  ? `bg-gradient-to-r ${item.color} text-white shadow-md`
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <span>{item.emoji}</span>
              <span>{localize(language, item.shortTitle)}</span>
              {done && <span>✓</span>}
            </button>
          );
        })}
      </div>

      {/* Experiment Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  activity.safetyRating === 'green'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                }`}
              >
                {activity.safetyRating === 'green'
                  ? localize(language, UI_STRINGS.realLab.safetyGreen)
                  : localize(language, UI_STRINGS.realLab.safetyAmber)}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {localize(language, activity.ageSuitability)}
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {lab.emoji} {localize(language, activity.title)}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {localize(language, activity.learningObjective)}
            </p>
          </div>

          {isApproved ? (
            <span className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              {localize(language, UI_STRINGS.realLab.parentApproved)}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
              <Lock className="h-4 w-4" />
              {localize(language, UI_STRINGS.realLab.parentApprovalNeeded)}
            </span>
          )}
        </div>

        {/* Parent Approval Gate if required */}
        {!isApproved && (
          <div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-500/40 dark:bg-amber-500/10">
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                🔐 {localize(language, UI_STRINGS.realLab.approveNow)}
              </div>
              <input
                type="password"
                maxLength={4}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="1234"
                className="w-24 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-center text-sm font-bold text-slate-900 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="button"
                onClick={handleApprove}
                className="rounded-xl bg-amber-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
              >
                {language === 'bn' ? 'অনুমোদন দিন' : 'Approve'}
              </button>
              {pinError && (
                <span className="text-xs font-bold text-red-600">
                  {localize(language, UI_STRINGS.parent.wrongPin)}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Materials & Safety Rules */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              🧺 {localize(language, UI_STRINGS.realLab.materials)}
            </h3>
            <ul className="mt-3 space-y-2">
              {activity.materials.map((m, idx) => {
                const checked = checkedMaterials.includes(idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedMaterials((prev) =>
                          prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                        )
                      }
                      className="flex items-center gap-2.5 text-left text-sm text-slate-700 dark:text-slate-200"
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-md border text-xs ${
                          checked
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                        }`}
                      >
                        {checked ? '✓' : ''}
                      </span>
                      <span className={checked ? 'line-through opacity-60' : ''}>
                        {localize(language, m)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-amber-900 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              {localize(language, UI_STRINGS.realLab.safetyFirst)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-amber-900/90 dark:text-amber-100">
              {activity.safetyNotes.map((note, idx) => (
                <li key={idx}>• {localize(language, note)}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Procedure Steps */}
        <div className="mt-6">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            📋 {localize(language, UI_STRINGS.realLab.procedure)}
          </h3>
          <ol className="mt-3 space-y-2.5">
            {activity.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-200"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span>{localize(language, step)}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Expected Observations & Reflection */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
            <h4 className="font-display text-sm font-bold text-sky-900 dark:text-sky-200">
              👀 {localize(language, UI_STRINGS.realLab.expectedObs)}
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
              {activity.expectedObservations.map((o, i) => (
                <li key={i}>• {localize(language, o)}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
            <h4 className="font-display text-sm font-bold text-indigo-900 dark:text-indigo-200">
              💬 {localize(language, UI_STRINGS.realLab.reflection)}
            </h4>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
              {activity.reflectionQuestions.map((q, i) => (
                <li key={i}>? {localize(language, q)}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Complete Button */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            disabled={!isApproved}
            onClick={() => completeRealLab(lab.id)}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {isCompleted
                ? `${localize(language, UI_STRINGS.common.completed)} (+15 XP Bonus)`
                : localize(language, UI_STRINGS.realLab.markDone)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
