import { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  Database,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { AVATARS, getRankForChild, LABS } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';
import type { AgeGroup } from '../types/wonderlab';
import { isSupabaseConfigured } from '../services/speechService';

export function ParentDashboardView() {
  const {
    language,
    parent,
    children,
    syncQueue,
    addChildProfile,
    updateChildAgeGroup,
    updateParentSettings,
    approveRealLab,
    flushSyncQueue,
    resetDemoData,
  } = useWonderLabStore();

  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinErr, setPinErr] = useState(false);

  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState<AgeGroup>('explorer');
  const [newAvatar, setNewAvatar] = useState(AVATARS[0].id);

  const unsynced = syncQueue.filter((e) => !e.synced).length;
  const supabaseReady = isSupabaseConfigured();

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === parent.pin) {
      setUnlocked(true);
      setPinErr(false);
    } else {
      setPinErr(true);
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
          <Lock className="h-8 w-8" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
          {localize(language, UI_STRINGS.parent.title)}
        </h1>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {localize(language, UI_STRINGS.parent.pinPrompt)}
        </p>

        <form onSubmit={handleUnlock} className="mt-5 space-y-3">
          <input
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="1234"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 py-3 text-center text-xl font-bold tracking-widest text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {pinErr && (
            <p className="text-xs font-bold text-red-500">
              {localize(language, UI_STRINGS.parent.wrongPin)}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-600 py-3 text-sm font-bold text-white shadow-md hover:brightness-110"
          >
            {localize(language, UI_STRINGS.parent.unlock)}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & COPPA Privacy Banner */}
      <section className="rounded-3xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-sky-50 p-5 dark:border-indigo-500/30 dark:from-slate-900 dark:to-indigo-950/40">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              🛡️ {localize(language, UI_STRINGS.parent.title)}
            </h1>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {localize(language, UI_STRINGS.parent.privacyNote)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <input
                type="checkbox"
                checked={parent.allowVoiceNarration}
                onChange={(e) => updateParentSettings({ allowVoiceNarration: e.target.checked })}
              />
              <span>Voice Narration</span>
            </label>
            <button
              type="button"
              onClick={() => setUnlocked(false)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Lock
            </button>
          </div>
        </div>
      </section>

      {/* Child Learning Progress & Safety Approvals */}
      <section className="grid gap-5 md:grid-cols-2">
        {children.map((child) => {
          const av = AVATARS.find((a) => a.id === child.avatarId) ?? AVATARS[0];
          const rank = getRankForChild(child.xp, child.completedMissionIds.length);
          return (
            <div
              key={child.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{av.emoji}</span>
                  <div>
                    <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {child.displayName}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {rank.emoji} {localize(language, rank.title)} • {child.xp} XP •{' '}
                      {child.learningMinutes} min
                    </div>
                  </div>
                </div>
                <select
                  value={child.ageGroup}
                  onChange={(e) => updateChildAgeGroup(child.id, e.target.value as AgeGroup)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="explorer">6–8 yrs (Explorer)</option>
                  <option value="junior">9–12 yrs (Junior)</option>
                </select>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-sky-50 p-2 dark:bg-sky-500/15">
                  <div className="text-lg font-bold text-sky-700 dark:text-sky-300">
                    {child.completedLabIds.length}/3
                  </div>
                  <div className="text-[10px] font-bold text-slate-500">Virtual Labs</div>
                </div>
                <div className="rounded-xl bg-emerald-50 p-2 dark:bg-emerald-500/15">
                  <div className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                    {child.completedRealLabIds.length}/3
                  </div>
                  <div className="text-[10px] font-bold text-slate-500">Real Labs</div>
                </div>
                <div className="rounded-xl bg-amber-50 p-2 dark:bg-amber-500/15">
                  <div className="text-lg font-bold text-amber-700 dark:text-amber-300">
                    {child.earnedBadgeIds.length}
                  </div>
                  <div className="text-[10px] font-bold text-slate-500">Badges</div>
                </div>
              </div>

              {/* Real-World Safety Approvals */}
              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  🧤 {localize(language, UI_STRINGS.parent.safetyApprovals)}
                </div>
                <div className="flex flex-wrap gap-2">
                  {LABS.map((lab) => {
                    const approved = child.approvedRealLabIds.includes(lab.id);
                    return (
                      <button
                        key={lab.id}
                        type="button"
                        onClick={() => approveRealLab(child.id, lab.id)}
                        className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold ${
                          approved
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        {approved && <CheckCircle2 className="h-3 w-3" />}
                        <span>
                          {lab.emoji} {localize(language, lab.shortTitle)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Add Child Profile */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
          <UserPlus className="h-5 w-5 text-sky-500" />
          <span>{localize(language, UI_STRINGS.parent.addChild)}</span>
        </h2>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="flex-1 min-w-[180px]">
            <span className="text-xs font-bold text-slate-500">
              {localize(language, UI_STRINGS.parent.childName)}
            </span>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g., Zara"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <select
            value={newAge}
            onChange={(e) => setNewAge(e.target.value as AgeGroup)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="explorer">Explorers (6–8 yrs)</option>
            <option value="junior">Junior Scientists (9–12 yrs)</option>
          </select>
          <div className="flex gap-1">
            {AVATARS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setNewAvatar(a.id)}
                className={`rounded-xl p-2 text-lg ${
                  newAvatar === a.id ? 'bg-sky-100 ring-2 ring-sky-500 dark:bg-sky-500/20' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {a.emoji}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              if (!newName.trim()) return;
              addChildProfile(newName, newAge, newAvatar);
              setNewName('');
            }}
            className="flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white hover:bg-sky-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </section>

      {/* Offline-First Storage & Supabase Sync Status */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Database className="mt-1 h-5 w-5 text-emerald-500" />
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {localize(language, UI_STRINGS.parent.syncSection)}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Local Offline Storage: Active • Queued Idempotent Sync Events: {unsynced} • Supabase
                Cloud: {supabaseReady ? 'Connected' : 'Ready (Add .env keys when deploying)'}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={flushSyncQueue}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Cloud className="h-4 w-4" />
              <span>Mark Synced</span>
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          <span>SQL Migration & Row-Level Security ready at supabase/migrations/001_initial_schema.sql</span>
          <RefreshCw className="ml-auto h-3.5 w-3.5" />
        </div>
      </section>
    </div>
  );
}
