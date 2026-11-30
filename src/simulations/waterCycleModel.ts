export interface WaterCycleParams {
  /** Initial/available water in basin (0 to 100%) */
  waterAvailability: number;
  /** Heating intensity from sun/burner (0 to 100%) */
  heatingIntensity: number;
  /** Upper-atmosphere cooling intensity (0 to 100%) */
  coolingIntensity: number;
  /** Ambient temperature in Celsius (5 to 45°C) */
  ambientTempC: number;
}

export interface WaterCycleState {
  waterLevel: number; // 0..100
  waterTempC: number; // 5..95
  vaporLevel: number; // 0..100
  cloudDensity: number; // 0..100
  dropletAccumulation: number; // 0..100 (must cross threshold to rain)
  evaporationRate: number; // 0..1
  condensationRate: number; // 0..1
  precipitationRate: number; // 0..1
  collectionTotal: number; // cumulative rain returned
  phase: 'idle' | 'evaporating' | 'condensing' | 'precipitating';
}

export const DEFAULT_WATER_PARAMS: WaterCycleParams = {
  waterAvailability: 80,
  heatingIntensity: 65,
  coolingIntensity: 70,
  ambientTempC: 24,
};

export function createInitialWaterCycleState(params: WaterCycleParams): WaterCycleState {
  return {
    waterLevel: clamp(params.waterAvailability, 0, 100),
    waterTempC: clamp(params.ambientTempC, 5, 45),
    vaporLevel: 0,
    cloudDensity: 0,
    dropletAccumulation: 0,
    evaporationRate: 0,
    condensationRate: 0,
    precipitationRate: 0,
    collectionTotal: 0,
    phase: 'idle',
  };
}

/**
 * Steps the simplified Water Cycle physical model by deltaTime (seconds).
 * Scientific invariants:
 * 1. Evaporation scales with heating intensity and exposed liquid water.
 * 2. Condensation requires BOTH water vapor AND sufficient cooling.
 * 3. Precipitation occurs ONLY when cloud droplet accumulation exceeds threshold (>= 55).
 *    Cooling alone with zero vapor NEVER produces rain.
 */
export function stepWaterCycle(
  prev: WaterCycleState,
  params: WaterCycleParams,
  dt: number
): WaterCycleState {
  const safeDt = clamp(dt, 0, 0.25);
  const heat = clamp(params.heatingIntensity, 0, 100) / 100;
  const cool = clamp(params.coolingIntensity, 0, 100) / 100;
  const ambient = clamp(params.ambientTempC, 5, 45);

  // Target water temperature responds to heating + ambient
  const targetTemp = clamp(ambient + heat * 55, 5, 92);
  const waterTempC = prev.waterTempC + (targetTemp - prev.waterTempC) * Math.min(1, safeDt * 1.8);

  // Evaporation requires exposed liquid water & thermal energy
  const waterFactor = prev.waterLevel > 1 ? Math.min(1, prev.waterLevel / 25) : 0;
  const thermalDrive = Math.max(0, (waterTempC - 18) / 70);
  const evaporationRate = clamp(waterFactor * (heat * 0.7 + thermalDrive * 0.45), 0, 1);

  const evaporated = evaporationRate * 14 * safeDt;
  let waterLevel = clamp(prev.waterLevel - evaporated, 0, 100);
  let vaporLevel = clamp(prev.vaporLevel + evaporated * 1.35, 0, 100);

  // Condensation requires both vapor and cooling
  const coolingDrive = Math.max(0, cool - 0.12) / 0.88;
  const condensationRate = vaporLevel > 2
    ? clamp((vaporLevel / 60) * coolingDrive, 0, 1)
    : 0;

  const condensed = condensationRate * 18 * safeDt;
  vaporLevel = clamp(vaporLevel - condensed * 0.85, 0, 100);

  // Cloud density & droplet accumulation grow from condensation, dissipate slowly if warm
  const dissipation = (1 - cool) * 6 * safeDt;
  const cloudDensity = clamp(prev.cloudDensity + condensed * 1.4 - dissipation, 0, 100);
  let dropletAccumulation = clamp(
    prev.dropletAccumulation + condensed * 1.25 - dissipation * 0.8,
    0,
    100
  );

  // Precipitation occurs ONLY once droplets grow heavy enough (threshold 55)
  const PRECIP_THRESHOLD = 55;
  let precipitationRate = 0;
  let collectionTotal = prev.collectionTotal;

  if (dropletAccumulation >= PRECIP_THRESHOLD && cloudDensity >= 35) {
    precipitationRate = clamp((dropletAccumulation - PRECIP_THRESHOLD) / 45 + 0.25, 0, 1);
    const rainFall = precipitationRate * 16 * safeDt;
    dropletAccumulation = clamp(dropletAccumulation - rainFall * 0.72, 0, 100);
    waterLevel = clamp(waterLevel + rainFall * 0.65, 0, 100);
    collectionTotal += rainFall;
  }

  let phase: WaterCycleState['phase'] = 'idle';
  if (precipitationRate > 0.15) phase = 'precipitating';
  else if (condensationRate > 0.12 || cloudDensity > 25) phase = 'condensing';
  else if (evaporationRate > 0.1) phase = 'evaporating';

  return {
    waterLevel,
    waterTempC,
    vaporLevel,
    cloudDensity,
    dropletAccumulation,
    evaporationRate,
    condensationRate,
    precipitationRate,
    collectionTotal,
    phase,
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
