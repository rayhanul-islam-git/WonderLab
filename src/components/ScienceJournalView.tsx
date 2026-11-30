import { useRef, useState } from 'react';
import { BookOpen, Eraser, PenTool, Save } from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { getLabById, LABS } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';
import type { LabId } from '../types/wonderlab';

export function ScienceJournalView() {
  const { language, activeLabId, children, activeChildId, journalEntries, attempts, addJournalEntry } =
    useWonderLabStore();
  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0];

  const [labId, setLabId] = useState<LabId>(activeLabId);
  const [hypothesis, setHypothesis] = useState('');
  const [whatIDid, setWhatIDid] = useState('');
  const [observation, setObservation] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [quickObs, setQuickObs] = useState<string[]>([]);
  const [isRealLab, setIsRealLab] = useState(false);
  const [penColor, setPenColor] = useState('#0ea5e9');
  const [savedNotice, setSavedNotice] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const hasDrawnRef = useRef(false);

  const selectedLab = getLabById(labId);
  const myEntries = journalEntries.filter((e) => e.childId === activeChild.id);
  const myAttempts = attempts.filter((a) => a.childId === activeChild.id);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    hasDrawnRef.current = true;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawnRef.current = false;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!observation.trim() && quickObs.length === 0) return;

    const drawingDataUrl =
      hasDrawnRef.current && canvasRef.current
        ? canvasRef.current.toDataURL('image/png')
        : undefined;

    addJournalEntry({
      labId,
      hypothesis: hypothesis.trim(),
      whatIDid: whatIDid.trim(),
      observation: observation.trim() || quickObs.join('; '),
      quickObservations: quickObs,
      conclusion: conclusion.trim(),
      drawingDataUrl,
      isRealLab,
    });

    setHypothesis('');
    setWhatIDid('');
    setObservation('');
    setConclusion('');
    setQuickObs([]);
    clearCanvas();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-violet-200 bg-gradient-to-r from-violet-50 to-purple-50 p-5 dark:border-violet-500/30 dark:from-slate-900 dark:to-violet-950/40">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          📓 {localize(language, UI_STRINGS.journal.title)}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {localize(language, UI_STRINGS.journal.subtitle)}
        </p>
      </div>

      {/* New Journal Entry Form */}
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            ✏️ {localize(language, UI_STRINGS.journal.newEntry)}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={labId}
              onChange={(e) => setLabId(e.target.value as LabId)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {LABS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.emoji} {localize(language, l.shortTitle)}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <input
                type="checkbox"
                checked={isRealLab}
                onChange={(e) => setIsRealLab(e.target.checked)}
              />
              <span>{localize(language, UI_STRINGS.nav.realLab)}</span>
            </label>
          </div>
        </div>

        {/* Quick-Pick Observation Chips (great for Ages 6-8!) */}
        <div className="mt-4">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {language === 'bn' ? 'দ্রুত পর্যবেক্ষণ বাছাই করো:' : 'Quick Observation Chips:'}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {selectedLab.quickObservations.map((q, idx) => {
              const txt = localize(language, q);
              const active = quickObs.includes(txt);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setQuickObs((prev) =>
                      prev.includes(txt) ? prev.filter((x) => x !== txt) : [...prev, txt]
                    )
                  }
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {active ? '✓ ' : '+ '}
                  {txt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field
            label={localize(language, UI_STRINGS.journal.hypothesis)}
            value={hypothesis}
            onChange={setHypothesis}
          />
          <Field
            label={localize(language, UI_STRINGS.journal.whatIDid)}
            value={whatIDid}
            onChange={setWhatIDid}
          />
          <Field
            label={localize(language, UI_STRINGS.journal.observation)}
            value={observation}
            onChange={setObservation}
          />
          <Field
            label={localize(language, UI_STRINGS.journal.conclusion)}
            value={conclusion}
            onChange={setConclusion}
          />
        </div>

        {/* Interactive Sketch Pad */}
        <div className="mt-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
              <PenTool className="h-4 w-4 text-violet-500" />
              <span>{localize(language, UI_STRINGS.journal.sketchPad)}</span>
            </div>
            <div className="flex items-center gap-2">
              {['#0ea5e9', '#f97316', '#10b981', '#8b5cf6', '#eab308'].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Color ${c}`}
                  onClick={() => setPenColor(c)}
                  className={`h-6 w-6 rounded-full border-2 ${
                    penColor === c ? 'scale-110 border-slate-900 dark:border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <button
                type="button"
                onClick={clearCanvas}
                className="flex items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                <Eraser className="h-3.5 w-3.5" />
                <span>{localize(language, UI_STRINGS.journal.clearCanvas)}</span>
              </button>
            </div>
          </div>
          <canvas
            ref={canvasRef}
            width={640}
            height={190}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="h-44 w-full touch-none rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div className="mt-5 flex items-center justify-between">
          {savedNotice ? (
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              ✓ {language === 'bn' ? 'জার্নালে সেভ হয়েছে (+২৫ XP)!' : 'Saved to Journal (+25 XP)!'}
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110"
          >
            <Save className="h-4 w-4" />
            <span>{localize(language, UI_STRINGS.journal.saveEntry)}</span>
          </button>
        </div>
      </form>

      {/* Saved Journal Entries */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-5 w-5 text-violet-500" />
          <span>
            {language === 'bn' ? 'সংরক্ষিত নোটসমূহ' : 'Saved Entries'} ({myEntries.length})
          </span>
        </h2>

        {myEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            {localize(language, UI_STRINGS.journal.noEntries)}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {myEntries.map((entry) => {
              const l = getLabById(entry.labId);
              return (
                <div
                  key={entry.id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-sky-600 dark:text-sky-400">
                      {l.emoji} {localize(language, l.shortTitle)}{' '}
                      {entry.isRealLab ? '• Real Lab' : '• Virtual Lab'}
                    </span>
                    <span className="text-slate-400">
                      {new Date(entry.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {entry.hypothesis && (
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                      <strong>Hypothesis:</strong> {entry.hypothesis}
                    </p>
                  )}
                  <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-100">
                    {entry.observation}
                  </p>
                  {entry.conclusion && (
                    <p className="mt-1.5 text-xs text-emerald-700 dark:text-emerald-300">
                      <strong>Learned:</strong> {entry.conclusion}
                    </p>
                  )}
                  {entry.drawingDataUrl && (
                    <img
                      src={entry.drawingDataUrl}
                      alt="Child science sketch"
                      className="mt-3 h-32 w-full rounded-xl border border-slate-200 bg-slate-50 object-contain dark:border-slate-700 dark:bg-slate-950"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent 3D Experiment Trials Log */}
      {myAttempts.length > 0 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            🧪 {language === 'bn' ? 'সাম্প্রতিক ৩ডি পরীক্ষার রেকর্ড' : 'Recent 3D Experiment Trials'} ({myAttempts.length})
          </h3>
          <div className="mt-3 space-y-2">
            {myAttempts.slice(0, 6).map((a) => {
              const l = getLabById(a.labId);
              return (
                <div
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2 text-xs dark:bg-slate-800/70"
                >
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    {l.emoji} {localize(language, l.shortTitle)} — Trial #{a.attemptNumber}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {Object.entries(a.resultSummary)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(' · ')}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{label}</span>
      <textarea
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
    </label>
  );
}
