export interface VolcanoParams {
  /** Baking soda quantity in grams (0 to 60g) */
  bakingSodaGrams: number;
  /** Vinegar liquid volume in mL (0 to 150mL) */
  vinegarMl: number;
  /** Vent opening width factor (0.25 narrow .. 1.0 wide) */
  ventOpening: number;
  /** Cone slope angle in degrees (25 .. 60) */
  coneSlopeDeg: number;
}

export interface VolcanoState {
  isReacting: boolean;
  remainingFuel: number; // 0..100%
  gasRate: number; // 0..1 CO2 generation rate
  bubbleIntensity: number; // 0..1
  foamExpansion: number; // 0..1
  eruptionHeight: number; // meters-scaled 0..4.5
  flowDistance: number; // 0..1 down the slope
  stage: 'ready' | 'bubbling' | 'erupting' | 'flowing' | 'settled';
}

export const DEFAULT_VOLCANO_PARAMS: VolcanoParams = {
  bakingSodaGrams: 30,
  vinegarMl: 90,
  ventOpening: 0.55,
  coneSlopeDeg: 42,
};

export function createInitialVolcanoState(): VolcanoState {
  return {
    isReacting: false,
    remainingFuel: 100,
    gasRate: 0,
    bubbleIntensity: 0,
    foamExpansion: 0,
    eruptionHeight: 0,
    flowDistance: 0,
    stage: 'ready',
  };
}

/**
 * Pure stoichiometric-inspired classroom volcano model (Baking Soda + Vinegar -> CO2 foam).
 * Scientific invariants:
 * 1. If either baking soda OR vinegar is 0, no reaction occurs (gasRate = 0, eruptionHeight = 0).
 * 2. Limiting reactant controls reaction magnitude.
 * 3. Narrower vent focuses upward velocity, increasing peak eruption height for the same gas rate.
 */
export function calculatePeakEruptionPotential(params: VolcanoParams): number {
  const soda = clamp(params.bakingSodaGrams, 0, 60);
  const vinegar = clamp(params.vinegarMl, 0, 150);
  if (soda <= 0 || vinegar <= 0) return 0;

  // Limiting reactant ratio (roughly 1g soda per 2.5mL vinegar)
  const sodaNorm = soda / 60;
  const vinegarNorm = vinegar / 150;
  const limiting = Math.min(sodaNorm, vinegarNorm);
  const excessBoost = 0.2 * Math.max(sodaNorm, vinegarNorm);
  const reactionStrength = clamp(limiting * 0.85 + excessBoost, 0, 1);

  // Narrower vent focuses upward foam plume
  const ventFocus = 1 + (1 - clamp(params.ventOpening, 0.25, 1)) * 0.75;
  return clamp(reactionStrength * ventFocus * 2.8, 0, 4.5);
}

export function stepVolcano(
  prev: VolcanoState,
  params: VolcanoParams,
  dt: number
): VolcanoState {
  const safeDt = clamp(dt, 0, 0.25);
  const peak = calculatePeakEruptionPotential(params);

  if (!prev.isReacting || peak <= 0) {
    return {
      ...prev,
      gasRate: Math.max(0, prev.gasRate - safeDt * 1.2),
      bubbleIntensity: Math.max(0, prev.bubbleIntensity - safeDt * 0.9),
      eruptionHeight: Math.max(0, prev.eruptionHeight - safeDt * 2.0),
      stage: prev.flowDistance > 0.1 ? 'settled' : 'ready',
    };
  }

  // Consume reactant fuel over time
  const burnRate = 12 + peak * 3.2;
  const remainingFuel = clamp(prev.remainingFuel - burnRate * safeDt, 0, 100);

  if (remainingFuel <= 0) {
    const eruptionHeight = Math.max(0, prev.eruptionHeight - safeDt * 2.2);
    const bubbleIntensity = Math.max(0, prev.bubbleIntensity - safeDt * 0.6);
    const foamExpansion = Math.max(0.15, prev.foamExpansion - safeDt * 0.25);
    return {
      isReacting: eruptionHeight > 0.05 || bubbleIntensity > 0.05,
      remainingFuel: 0,
      gasRate: 0,
      bubbleIntensity,
      foamExpansion,
      eruptionHeight,
      flowDistance: prev.flowDistance,
      stage: eruptionHeight > 0.1 ? 'flowing' : 'settled',
    };
  }

  // Bell-shaped reaction pulse: ramps up rapidly, peaks, then tapers
  const progress = 1 - remainingFuel / 100;
  const curve = Math.sin(Math.min(1, progress * 1.15) * Math.PI);
  const gasRate = clamp((peak / 3.2) * Math.max(0.2, curve), 0, 1);
  const bubbleIntensity = clamp(gasRate * 1.15, 0, 1);
  const targetHeight = peak * Math.max(0.15, curve);
  const eruptionHeight = prev.eruptionHeight + (targetHeight - prev.eruptionHeight) * Math.min(1, safeDt * 4.5);
  const foamExpansion = clamp(prev.foamExpansion + gasRate * safeDt * 0.65, 0, 1);

  // Flow speed down cone increases with steeper cone slope
  const slopeFactor = clamp(params.coneSlopeDeg, 25, 60) / 45;
  const flowDistance = clamp(
    prev.flowDistance + (foamExpansion > 0.25 ? gasRate * slopeFactor * safeDt * 0.42 : 0),
    0,
    1
  );

  let stage: VolcanoState['stage'] = 'bubbling';
  if (eruptionHeight > 0.6) stage = 'erupting';
  else if (flowDistance > 0.25) stage = 'flowing';

  return {
    isReacting: true,
    remainingFuel,
    gasRate,
    bubbleIntensity,
    foamExpansion,
    eruptionHeight,
    flowDistance,
    stage,
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
