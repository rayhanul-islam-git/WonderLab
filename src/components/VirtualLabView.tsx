import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Hand,
  Info,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useWonderLabStore } from '../store/useWonderLabStore';
import { getLabById, LABS } from '../data/labsData';
import { localize, UI_STRINGS } from '../i18n/translations';
import type { ExperimentStage } from '../types/wonderlab';
import {
  createInitialWaterCycleState,
  DEFAULT_WATER_PARAMS,
  stepWaterCycle,
  type WaterCycleParams,
} from '../simulations/waterCycleModel';
import {
  createInitialVolcanoState,
  DEFAULT_VOLCANO_PARAMS,
  stepVolcano,
  type VolcanoParams,
} from '../simulations/volcanoModel';
import {
  DEFAULT_PLANT_PARAMS,
  evaluatePlantGrowth,
  type PlantGrowthParams,
} from '../simulations/plantGrowthModel';
import { WaterCycleScene3D } from './three/WaterCycleScene3D';
import { VolcanoScene3D } from './three/VolcanoScene3D';
import { PlantGrowthScene3D } from './three/PlantGrowthScene3D';
import { speakText } from '../services/speechService';

const STAGES: ExperimentStage[] = [
  'introduction',
  'hypothesis',
  'experiment',
  'observation',
  'explanation',
  'assessment',
  'reward',
];

export function VirtualLabView() {
  const {
    theme,
    language,
    activeLabId,
    children,
    activeChildId,
    parent,
    openLab,
    recordExperimentAttempt,
    completeQuiz,
    setActiveSection,
  } = useWonderLabStore();

  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0];
  const isExplorer = activeChild.ageGroup === 'explorer';
  const lab = getLabById(activeLabId);

  const [stage, setStage] = useState<ExperimentStage>('introduction');
  const [selectedHypothesis, setSelectedHypothesis] = useState<number | null>(null);
  const [selectedObs, setSelectedObs] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Simulation states for each of the 3 labs
  const [waterParams, setWaterParams] = useState<WaterCycleParams>(DEFAULT_WATER_PARAMS);
  const [waterState, setWaterState] = useState(() => createInitialWaterCycleState(DEFAULT_WATER_PARAMS));
  const [waterRunning, setWaterRunning] = useState(true);
  const [waterHistory, setWaterHistory] = useState<number[]>([]);

  const [volcanoParams, setVolcanoParams] = useState<VolcanoParams>(DEFAULT_VOLCANO_PARAMS);
  const [volcanoState, setVolcanoState] = useState(() => createInitialVolcanoState());
  const [volcanoHistory, setVolcanoHistory] = useState<number[]>([]);

  const [plantParams, setPlantParams] = useState<PlantGrowthParams>(DEFAULT_PLANT_PARAMS);
  const [plantAutoGrow, setPlantAutoGrow] = useState(false);
  const plantState = useMemo(() => evaluatePlantGrowth(plantParams), [plantParams]);

  // Reset stage when switching labs
  useEffect(() => {
    setStage('introduction');
    setSelectedHypothesis(null);
    setSelectedObs([]);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setWaterParams(DEFAULT_WATER_PARAMS);
    setWaterState(createInitialWaterCycleState(DEFAULT_WATER_PARAMS));
    setWaterHistory([]);
    setVolcanoParams(DEFAULT_VOLCANO_PARAMS);
    setVolcanoState(createInitialVolcanoState());
    setVolcanoHistory([]);
    setPlantParams(DEFAULT_PLANT_PARAMS);
    setPlantAutoGrow(false);
  }, [activeLabId]);

  // Real-time simulation loop (60fps step decoupled from 3D visuals)
  const waterParamsRef = useRef(waterParams);
  waterParamsRef.current = waterParams;
  const volcanoParamsRef = useRef(volcanoParams);
  volcanoParamsRef.current = volcanoParams;

  useEffect(() => {
    if (stage !== 'experiment') return;
    let frameId = 0;
    let last = performance.now();
    let sampleAccum = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;
      sampleAccum += dt;

      if (activeLabId === 'water-cycle' && waterRunning) {
        setWaterState((prev) => {
          const next = stepWaterCycle(prev, waterParamsRef.current, dt);
          if (sampleAccum > 0.45) {
            setWaterHistory((h) => [...h.slice(-24), Math.round(next.cloudDensity)]);
          }
          return next;
        });
      }

      if (activeLabId === 'volcano') {
        setVolcanoState((prev) => {
          if (!prev.isReacting && prev.eruptionHeight <= 0.01) return prev;
          const next = stepVolcano(prev, volcanoParamsRef.current, dt);
          if (sampleAccum > 0.3) {
            setVolcanoHistory((h) => [...h.slice(-24), Math.round(next.eruptionHeight * 22)]);
          }
          return next;
        });
      }

      if (activeLabId === 'plant-growth' && plantAutoGrow) {
        setPlantParams((p) => {
          if (p.growthDay >= 14) {
            setPlantAutoGrow(false);
            return p;
          }
          return { ...p, growthDay: Math.min(14, +(p.growthDay + dt * 1.4).toFixed(2)) };
        });
      }

      if (sampleAccum > 0.45) sampleAccum = 0;
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [stage, activeLabId, waterRunning, plantAutoGrow]);

  const handleSaveTrialAndContinue = () => {
    const hypText =
      selectedHypothesis !== null
        ? localize(language, lab.hypothesisChoices[selectedHypothesis])
        : 'Exploratory trial';

    if (activeLabId === 'water-cycle') {
      recordExperimentAttempt(
        'water-cycle',
        hypText,
        { ...waterParams },
        {
          phase: waterState.phase,
          cloudDensity: Math.round(waterState.cloudDensity),
          collectionTotal: Math.round(waterState.collectionTotal),
        },
        waterState.collectionTotal > 1 || waterState.cloudDensity > 25
      );
    } else if (activeLabId === 'volcano') {
      recordExperimentAttempt(
        'volcano',
        hypText,
        { ...volcanoParams },
        {
          stage: volcanoState.stage,
          maxFoam: Math.round(volcanoState.foamExpansion * 100),
        },
        volcanoState.flowDistance > 0.05 || volcanoState.foamExpansion > 0.1
      );
    } else {
      recordExperimentAttempt(
        'plant-growth',
        hypText,
        { ...plantParams },
        {
          stage: plantState.stage,
          healthScore: plantState.healthScore,
          leafCount: plantState.leafCount,
        },
        plantState.germinated
      );
    }
    setStage('observation');
  };

  const handleQuizSubmit = () => {
    let score = 0;
    lab.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score++;
    });
    setQuizSubmitted(true);
    completeQuiz(lab.id, score, lab.quiz.length);
  };

  const renderSparkline = (values: number[], color: string, label: string) => {
    if (isExplorer || values.length < 2) return null;
    const max = Math.max(100, ...values);
    const points = values
      .map((v, i) => `${(i / (values.length - 1)) * 220},${52 - (v / max) * 46}`)
      .join(' ');
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
        <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          📈 {label}
        </div>
        <svg viewBox="0 0 220 56" className="h-12 w-full">
          <polyline fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" points={points} />
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Lab Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {LABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLab(item.id, 'virtual-lab')}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition ${
                item.id === activeLabId
                  ? `bg-gradient-to-r ${item.color} text-white shadow-md`
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <span>{item.emoji}</span>
              <span>{localize(language, item.shortTitle)}</span>
            </button>
          ))}
        </div>

        {/* Scientific Model Badge */}
        <div className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
          <Info className="h-3.5 w-3.5" />
          <span>{localize(language, UI_STRINGS.common.modelDisclaimer)}</span>
        </div>
      </div>

      {/* 7-Stage Lifecycle Stepper */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {STAGES.map((st, idx) => {
          const active = st === stage;
          const passed = STAGES.indexOf(stage) > idx;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStage(st)}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                active
                  ? 'bg-sky-600 text-white shadow-sm'
                  : passed
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              {localize(language, UI_STRINGS.stages[st])}
            </button>
          );
        })}
      </div>

      {/* STAGE 1: INTRODUCTION (DISCOVER) */}
      {stage === 'introduction' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${lab.color} text-3xl`}>
                {lab.emoji}
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {localize(language, lab.title)}
                </h2>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {localize(language, lab.zoneName)}
                </p>
              </div>
            </div>

            {parent.allowVoiceNarration && (
              <button
                type="button"
                onClick={() =>
                  speakText(localize(language, lab.introStory[activeChild.ageGroup]), language)
                }
                className="flex items-center gap-1.5 rounded-xl bg-sky-100 px-3 py-2 text-xs font-bold text-sky-700 hover:bg-sky-200 dark:bg-sky-500/20 dark:text-sky-300"
              >
                <Volume2 className="h-4 w-4" />
                <span>{localize(language, UI_STRINGS.common.listen)}</span>
              </button>
            )}
          </div>

          <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {localize(language, lab.introStory[activeChild.ageGroup])}
          </p>

          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <strong>🔬 {localize(language, UI_STRINGS.common.modelDisclaimer)}:</strong>{' '}
            {localize(language, lab.scientificModelNote)}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setStage('hypothesis')}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-110"
            >
              <span>{localize(language, UI_STRINGS.stages.hypothesis)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: HYPOTHESIS (PREDICT) */}
      {stage === 'hypothesis' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            🤔 {localize(language, lab.hypothesisPrompt)}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {localize(language, UI_STRINGS.common.noPunishmentNote)}
          </p>

          <div className="mt-4 grid gap-3">
            {lab.hypothesisChoices.map((choice, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedHypothesis(idx)}
                className={`rounded-2xl border p-4 text-left text-sm font-semibold transition ${
                  selectedHypothesis === idx
                    ? 'border-sky-500 bg-sky-50 text-sky-900 ring-2 ring-sky-500/30 dark:bg-sky-500/15 dark:text-sky-100'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                }`}
              >
                {localize(language, choice)}
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={() => setStage('introduction')}
              className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {localize(language, UI_STRINGS.common.back)}
            </button>
            <button
              type="button"
              onClick={() => setStage('experiment')}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-110"
            >
              <span>{localize(language, UI_STRINGS.common.startExperiment)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: INTERACTIVE 3D EXPERIMENT */}
      {stage === 'experiment' && (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* 3D Viewport */}
          <div className="space-y-3 lg:col-span-7">
            {activeLabId === 'water-cycle' && (
              <WaterCycleScene3D theme={theme} params={waterParams} simState={waterState} />
            )}
            {activeLabId === 'volcano' && (
              <VolcanoScene3D theme={theme} params={volcanoParams} simState={volcanoState} />
            )}
            {activeLabId === 'plant-growth' && (
              <PlantGrowthScene3D theme={theme} params={plantParams} simState={plantState} />
            )}

            {/* Live Scientific Telemetry Bar */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {activeLabId === 'water-cycle' && (
                <>
                  <MetricCard label={language === 'bn' ? 'তাপমাত্রা' : 'Water Temp'} value={`${Math.round(waterState.waterTempC)}°C`} />
                  <MetricCard label={language === 'bn' ? 'বাষ্প' : 'Vapor'} value={`${Math.round(waterState.vaporLevel)}%`} />
                  <MetricCard label={language === 'bn' ? 'মেঘের ঘনত্ব' : 'Cloud'} value={`${Math.round(waterState.cloudDensity)}%`} />
                  <MetricCard
                    label={language === 'bn' ? 'অবস্থা' : 'Phase'}
                    value={waterState.phase.toUpperCase()}
                    highlight={waterState.phase === 'precipitating'}
                  />
                </>
              )}
              {activeLabId === 'volcano' && (
                <>
                  <MetricCard label={language === 'bn' ? 'CO₂ গ্যাস' : 'CO₂ Gas'} value={`${Math.round(volcanoState.gasRate * 100)}%`} />
                  <MetricCard label={language === 'bn' ? 'ফেনা উচ্চতা' : 'Plume'} value={`${volcanoState.eruptionHeight.toFixed(1)}m`} />
                  <MetricCard label={language === 'bn' ? 'প্রবাহ' : 'Flow'} value={`${Math.round(volcanoState.flowDistance * 100)}%`} />
                  <MetricCard label={language === 'bn' ? 'ধাপ' : 'Stage'} value={volcanoState.stage.toUpperCase()} highlight={volcanoState.stage === 'erupting'} />
                </>
              )}
              {activeLabId === 'plant-growth' && (
                <>
                  <MetricCard label={language === 'bn' ? 'দিন' : 'Day'} value={`${plantParams.growthDay.toFixed(1)} / 14`} />
                  <MetricCard label={language === 'bn' ? 'ধাপ' : 'Stage'} value={plantState.stage.toUpperCase()} highlight={plantState.stage === 'mature'} />
                  <MetricCard label={language === 'bn' ? 'পাতা' : 'Leaves'} value={`${plantState.leafCount}`} />
                  <MetricCard label={language === 'bn' ? 'স্বাস্থ্য' : 'Health'} value={`${plantState.healthScore}%`} />
                </>
              )}
            </div>
          </div>

          {/* Interactive Variable Control Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  🎛️ {language === 'bn' ? 'ভ্যারিয়েবল কন্ট্রোল' : 'Experiment Controls'}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    if (activeLabId === 'water-cycle') {
                      setWaterState(createInitialWaterCycleState(waterParams));
                      setWaterHistory([]);
                    } else if (activeLabId === 'volcano') {
                      setVolcanoState(createInitialVolcanoState());
                      setVolcanoHistory([]);
                    } else {
                      setPlantParams(DEFAULT_PLANT_PARAMS);
                      setPlantAutoGrow(false);
                    }
                  }}
                  className="flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{localize(language, UI_STRINGS.common.reset)}</span>
                </button>
              </div>

              {/* WATER CYCLE CONTROLS */}
              {activeLabId === 'water-cycle' && (
                <div className="space-y-3.5">
                  <SliderControl
                    label={language === 'bn' ? '💧 পানির পরিমাণ' : '💧 Water Availability'}
                    value={waterParams.waterAvailability}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => {
                      setWaterParams((p) => ({ ...p, waterAvailability: v }));
                      setWaterState((s) => ({ ...s, waterLevel: v }));
                    }}
                  />
                  <SliderControl
                    label={language === 'bn' ? '☀️ তাপের তীব্রতা (হিট)' : '☀️ Heating Intensity'}
                    value={waterParams.heatingIntensity}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => setWaterParams((p) => ({ ...p, heatingIntensity: v }))}
                  />
                  <SliderControl
                    label={language === 'bn' ? '❄️ উপরের শীতলতা (কুলিং)' : '❄️ Upper Air Cooling'}
                    value={waterParams.coolingIntensity}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => setWaterParams((p) => ({ ...p, coolingIntensity: v }))}
                  />
                  {!isExplorer && (
                    <SliderControl
                      label={language === 'bn' ? '🌡️ পরিবেশের তাপমাত্রা' : '🌡️ Ambient Temperature'}
                      value={waterParams.ambientTempC}
                      min={5}
                      max={45}
                      unit="°C"
                      onChange={(v) => setWaterParams((p) => ({ ...p, ambientTempC: v }))}
                    />
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setWaterRunning((r) => !r)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sky-100 py-2.5 text-xs font-bold text-sky-800 dark:bg-sky-500/20 dark:text-sky-200"
                    >
                      {waterRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      <span>{waterRunning ? (language === 'bn' ? 'বিরতি' : 'Pause') : (language === 'bn' ? 'চালু করো' : 'Resume')}</span>
                    </button>
                  </div>
                  {renderSparkline(waterHistory, '#0ea5e9', 'Cloud Density Over Time')}
                </div>
              )}

              {/* VOLCANO CONTROLS */}
              {activeLabId === 'volcano' && (
                <div className="space-y-3.5">
                  <SliderControl
                    label={language === 'bn' ? '🥄 বেকিং সোডা' : '🥄 Baking Soda'}
                    value={volcanoParams.bakingSodaGrams}
                    min={0}
                    max={60}
                    unit="g"
                    onChange={(v) => setVolcanoParams((p) => ({ ...p, bakingSodaGrams: v }))}
                  />
                  <SliderControl
                    label={language === 'bn' ? '🧪 ভিনেগার' : '🧪 Vinegar Volume'}
                    value={volcanoParams.vinegarMl}
                    min={0}
                    max={150}
                    unit="mL"
                    onChange={(v) => setVolcanoParams((p) => ({ ...p, vinegarMl: v }))}
                  />
                  <SliderControl
                    label={language === 'bn' ? '🌋 জ্বালামুখের প্রস্থ' : '🌋 Vent Opening Width'}
                    value={Math.round(volcanoParams.ventOpening * 100)}
                    min={25}
                    max={100}
                    unit="%"
                    onChange={(v) => setVolcanoParams((p) => ({ ...p, ventOpening: v / 100 }))}
                  />
                  {!isExplorer && (
                    <SliderControl
                      label={language === 'bn' ? '📐 পাহাড়ের ঢাল' : '📐 Cone Slope Angle'}
                      value={volcanoParams.coneSlopeDeg}
                      min={25}
                      max={60}
                      unit="°"
                      onChange={(v) => setVolcanoParams((p) => ({ ...p, coneSlopeDeg: v }))}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setVolcanoHistory([]);
                      setVolcanoState({ ...createInitialVolcanoState(), isReacting: true });
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
                  >
                    <Flame className="h-4 w-4" />
                    <span>{language === 'bn' ? 'অগ্ন্যুৎপাত শুরু করো!' : 'Start Fizzy Eruption!'}</span>
                  </button>
                  {renderSparkline(volcanoHistory, '#f97316', 'Eruption Plume Height')}
                </div>
              )}

              {/* PLANT GROWTH CONTROLS */}
              {activeLabId === 'plant-growth' && (
                <div className="space-y-3.5">
                  <SliderControl
                    label={language === 'bn' ? '💧 পানির পরিমাণ' : '💧 Water Amount'}
                    value={plantParams.waterAmount}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => setPlantParams((p) => ({ ...p, waterAmount: v }))}
                  />
                  <SliderControl
                    label={language === 'bn' ? '☀️ সূর্যের আলো' : '☀️ Light Exposure'}
                    value={plantParams.lightExposure}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => setPlantParams((p) => ({ ...p, lightExposure: v }))}
                  />
                  {!isExplorer && (
                    <SliderControl
                      label={language === 'bn' ? '🪴 মাটির পুষ্টি' : '🪴 Soil Nutrients'}
                      value={plantParams.soilQuality}
                      min={10}
                      max={100}
                      unit="%"
                      onChange={(v) => setPlantParams((p) => ({ ...p, soilQuality: v }))}
                    />
                  )}
                  <SliderControl
                    label={language === 'bn' ? '📅 সময় (দিন)' : '📅 Growth Time'}
                    value={Math.round(plantParams.growthDay)}
                    min={0}
                    max={14}
                    unit={language === 'bn' ? ' দিন' : 'd'}
                    onChange={(v) => setPlantParams((p) => ({ ...p, growthDay: v }))}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (plantParams.growthDay >= 14) {
                        setPlantParams((p) => ({ ...p, growthDay: 0 }));
                      }
                      setPlantAutoGrow((g) => !g);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 py-3 text-sm font-bold text-white shadow-md hover:brightness-110"
                  >
                    {plantAutoGrow ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>
                      {plantAutoGrow
                        ? language === 'bn'
                          ? 'বৃদ্ধি থামাও'
                          : 'Pause Time-Lapse'
                        : language === 'bn'
                          ? 'টাইম-ল্যাপ্স বৃদ্ধি চালাও'
                          : 'Play 14-Day Time-Lapse'}
                    </span>
                  </button>

                  {/* Botanical Feedback Pill */}
                  <div className="rounded-xl bg-emerald-50 p-2.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200">
                    {plantState.statusKey === 'germinating-dark-ok' &&
                      (language === 'bn'
                        ? '🌱 দেখো! আলো ছাড়াই পানি পেয়ে বীজ অঙ্কুরিত হয়েছে! তবে পাতা বের হলে আলো লাগবে।'
                        : '🌱 Look! The seed germinated in the dark using water! It will need light once leaves emerge.')}
                    {plantState.statusKey === 'dry' &&
                      (language === 'bn'
                        ? '🏜️ মাটি খুব শুকনো — অঙ্কুরোদগমের জন্য পানি বাড়াও।'
                        : '🏜️ Soil is too dry — add water for germination.')}
                    {plantState.statusKey === 'low-light' &&
                      (language === 'bn'
                        ? '☁️ চারা বের হয়েছে! সুস্থ সবুজ পাতার জন্য সূর্যের আলো বাড়াও।'
                        : '☁️ Shoot emerged! Increase light for photosynthesis and healthy green leaves.')}
                    {plantState.statusKey === 'overwatered' &&
                      (language === 'bn'
                        ? '🌊 অতিরিক্ত পানি! শিকড়ের অক্সিজেনের জন্য পানি একটু কমাও।'
                        : '🌊 Overwatered! Reduce water slightly so roots can breathe.')}
                    {plantState.statusKey === 'thriving' &&
                      (language === 'bn'
                        ? '✨ চমৎকার পরিবেশ! তোমার চারা সুস্থভাবে বাড়ছে।'
                        : '✨ Great conditions! Your plant is developing healthily.')}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSaveTrialAndContinue}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 py-3 text-sm font-bold text-white shadow-md hover:brightness-110"
            >
              <span>{localize(language, UI_STRINGS.stages.observation)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: OBSERVATION */}
      {stage === 'observation' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            👀 {language === 'bn' ? 'পরীক্ষায় তুমি কী পর্যবেক্ষণ করলে?' : 'What did you observe in your 3D experiment?'}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {language === 'bn'
              ? 'তোমার দেখা সবগুলো পয়েন্ট সিলেক্ট করো:'
              : 'Tap everything you noticed during your simulation:'}
          </p>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {lab.quickObservations.map((obs, idx) => {
              const text = localize(language, obs);
              const checked = selectedObs.includes(text);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setSelectedObs((prev) =>
                      prev.includes(text) ? prev.filter((x) => x !== text) : [...prev, text]
                    )
                  }
                  className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left text-sm font-semibold transition ${
                    checked
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className={`h-4 w-4 shrink-0 ${checked ? 'text-emerald-500' : 'text-slate-300'}`} />
                  <span>{text}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex justify-between">
            <button
              type="button"
              onClick={() => setStage('experiment')}
              className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {localize(language, UI_STRINGS.common.tryAgain)}
            </button>
            <button
              type="button"
              onClick={() => setStage('explanation')}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md"
            >
              <span>{localize(language, UI_STRINGS.stages.explanation)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 5: EXPLANATION */}
      {stage === 'explanation' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              💡 {language === 'bn' ? 'বৈজ্ঞানিক ব্যাখ্যা' : 'Why Did That Happen?'}
            </h2>
            {parent.allowVoiceNarration && (
              <button
                type="button"
                onClick={() =>
                  speakText(localize(language, lab.explanation[activeChild.ageGroup]), language)
                }
                className="flex items-center gap-1.5 rounded-xl bg-sky-100 px-3 py-2 text-xs font-bold text-sky-700 dark:bg-sky-500/20 dark:text-sky-300"
              >
                <Volume2 className="h-4 w-4" />
                <span>{localize(language, UI_STRINGS.common.listen)}</span>
              </button>
            )}
          </div>

          <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {localize(language, lab.explanation[activeChild.ageGroup])}
          </p>

          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-500/30 dark:bg-sky-500/10">
            <div className="text-xs font-bold uppercase text-sky-700 dark:text-sky-300">
              {language === 'bn' ? 'শেখার মূল পয়েন্টসমূহ' : 'Key Takeaways'}
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
              {lab.learningObjectives.map((obj, idx) => (
                <li key={idx}>✓ {localize(language, obj)}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => setStage('assessment')}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md"
            >
              <span>{localize(language, UI_STRINGS.stages.assessment)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 6: ASSESSMENT (QUIZ) */}
      {stage === 'assessment' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            🧠 {language === 'bn' ? 'বিজ্ঞান চ্যালেঞ্জ কুইজ' : 'Discovery Challenge Quiz'}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {localize(language, UI_STRINGS.common.noPunishmentNote)}
          </p>

          <div className="mt-5 space-y-5">
            {lab.quiz.map((q, qIdx) => {
              const picked = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"
                >
                  <div className="font-bold text-slate-900 dark:text-white">
                    {qIdx + 1}. {localize(language, q.question)}
                  </div>
                  <div className="mt-3 grid gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = picked === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let style =
                        'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                      if (quizSubmitted) {
                        if (isCorrect) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-200';
                        else if (isSelected) style = 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200';
                      } else if (isSelected) {
                        style = 'border-sky-500 bg-sky-50 text-sky-900 ring-2 ring-sky-400/30 dark:bg-sky-500/20 dark:text-sky-100';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`rounded-xl border p-3 text-left text-sm font-semibold transition ${style}`}
                        >
                          {localize(language, opt)}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="mt-2.5 text-xs font-medium text-sky-700 dark:text-sky-300">
                      💡 {localize(language, q.explanation)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex justify-end gap-3">
            {!quizSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(quizAnswers).length < lab.quiz.length}
                onClick={handleQuizSubmit}
                className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-md disabled:opacity-40"
              >
                {language === 'bn' ? 'উত্তর জমা দাও' : 'Check My Discovery'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStage('reward')}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-md"
              >
                <Award className="h-4 w-4" />
                <span>{localize(language, UI_STRINGS.stages.reward)}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 7: REWARD */}
      {stage === 'reward' && (
        <div className="rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-8 text-center shadow-lg dark:border-amber-500/30 dark:from-slate-900 dark:via-indigo-950/60 dark:to-slate-900">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-4xl shadow-lg">
            🏆
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold text-slate-900 dark:text-white">
            <Sparkles className="mr-2 inline h-6 w-6 text-amber-500" />
            {language === 'bn' ? 'অভিনন্দন, দারুণ বিজ্ঞানী!' : 'Awesome Discovery, Scientist!'}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-300">
            {language === 'bn'
              ? `তুমি ${localize(language, lab.title)} সম্পন্ন করেছ এবং XP ও ব্যাজ অর্জন করেছ! এখন রিয়েল-ওয়ার্ল্ড ল্যাব পরীক্ষা করো বা জার্নালে নোট লিখো।`
              : `You completed the ${localize(language, lab.title)} and earned XP & your Scientist Badge! Now try the safe Real-World Experiment or log your sketch in My Science Journal.`}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openLab(lab.id, 'real-lab')}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-md"
            >
              <Hand className="h-4 w-4" />
              <span>{localize(language, UI_STRINGS.nav.realLab)}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('journal')}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 px-5 py-3 text-sm font-bold text-white shadow-md"
            >
              <BookOpen className="h-4 w-4" />
              <span>{localize(language, UI_STRINGS.nav.journal)}</span>
            </button>
            <button
              type="button"
              onClick={() => setStage('experiment')}
              className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {localize(language, UI_STRINGS.common.tryAgain)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-2.5 text-center ${
        highlight
          ? 'border-sky-400 bg-sky-50 dark:border-sky-500/50 dark:bg-sky-500/15'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </div>
      <div className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
        <span>{label}</span>
        <span className="rounded-lg bg-sky-100 px-2 py-0.5 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="wl-slider w-full bg-slate-200 dark:bg-slate-700"
      />
    </div>
  );
}
