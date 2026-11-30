export type PlantStage =
  | 'seed'
  | 'germination'
  | 'roots'
  | 'stem'
  | 'leaves'
  | 'mature';

export interface PlantGrowthParams {
  /** Water level in soil (0 to 100%) — optimal 45..80% */
  waterAmount: number;
  /** Light exposure (0 to 100%) — essential AFTER stem emergence */
  lightExposure: number;
  /** Soil nutrient richness (0 to 100%) */
  soilQuality: number;
  /** Elapsed days (0 to 14 days) */
  growthDay: number;
}

export interface PlantGrowthState {
  stage: PlantStage;
  germinated: boolean;
  rootLength: number; // 0..1 normalized
  stemHeight: number; // 0..1 normalized
  leafCount: number; // 0..8
  healthScore: number; // 0..100
  statusKey: 'dry' | 'overwatered' | 'low-light' | 'germinating-dark-ok' | 'thriving';
}

export const DEFAULT_PLANT_PARAMS: PlantGrowthParams = {
  waterAmount: 65,
  lightExposure: 75,
  soilQuality: 70,
  growthDay: 0,
};

/**
 * Pure botanical growth model for a bean seed.
 * Scientific invariants (PRD Section 6.4 & 16.2):
 * 1. Germination requires water (>= 25%) and time (>= 1.5 days), NOT sunlight.
 *    A seed in 0% light with adequate water still germinates and forms initial roots!
 * 2. Post-emergence stem vigor, leaf development, and mature health depend strongly on light.
 * 3. Severe dryness (< 20%) prevents germination; severe waterlogging (> 92%) reduces health.
 */
export function evaluatePlantGrowth(params: PlantGrowthParams): PlantGrowthState {
  const water = clamp(params.waterAmount, 0, 100);
  const light = clamp(params.lightExposure, 0, 100);
  const soil = clamp(params.soilQuality, 0, 100);
  const day = clamp(params.growthDay, 0, 14);

  // Water suitability curve: optimal around 50-80, drops if too dry or flooded
  let waterFactor = 0;
  if (water >= 25 && water <= 88) {
    waterFactor = 1 - Math.abs(water - 62) / 70;
  } else if (water > 88) {
    waterFactor = Math.max(0.25, 1 - (water - 88) / 18);
  } else {
    waterFactor = Math.max(0, (water / 25) * 0.2);
  }
  waterFactor = clamp(waterFactor, 0, 1);

  const soilFactor = 0.45 + (soil / 100) * 0.55;
  const lightFactor = clamp(light / 80, 0, 1);

  // Germination depends on water & days (NOT sunlight!)
  const canGerminate = water >= 25 && day >= 1.5;
  if (!canGerminate) {
    return {
      stage: 'seed',
      germinated: false,
      rootLength: 0,
      stemHeight: 0,
      leafCount: 0,
      healthScore: water < 25 ? 25 : 85,
      statusKey: water < 25 ? 'dry' : 'thriving',
    };
  }

  // Growth progress after germination
  const effectiveDays = Math.max(0, day - 1.5);
  const rootLength = clamp((effectiveDays / 6) * waterFactor * soilFactor, 0.08, 1);

  // Stem emerges around day 3.5; after emergence, light drives healthy development
  const stemDays = Math.max(0, day - 3.2);
  const postEmergenceLight = 0.22 + lightFactor * 0.78;
  const stemHeight = clamp((stemDays / 7.5) * waterFactor * soilFactor * postEmergenceLight, 0, 1);

  // Leaves require stem emergence AND light to develop fully
  let leafCount = 0;
  if (day >= 5 && stemHeight > 0.18) {
    const leafPotential = ((day - 4.5) / 8) * waterFactor * (0.15 + lightFactor * 0.85) * soilFactor;
    leafCount = Math.round(clamp(leafPotential * 8, 1, 8));
  }

  // Stage progression in strict biological order
  let stage: PlantStage = 'germination';
  if (day >= 11 && stemHeight >= 0.65 && leafCount >= 6 && light >= 40) {
    stage = 'mature';
  } else if (leafCount >= 2) {
    stage = 'leaves';
  } else if (stemHeight >= 0.15) {
    stage = 'stem';
  } else if (rootLength >= 0.22) {
    stage = 'roots';
  }

  // Health score
  const needsLightNow = stage === 'stem' || stage === 'leaves' || stage === 'mature';
  let health = waterFactor * 45 + soilFactor * 25 + (needsLightNow ? lightFactor * 30 : 30);
  if (water > 90) health -= 20;
  const healthScore = Math.round(clamp(health, 10, 100));

  let statusKey: PlantGrowthState['statusKey'] = 'thriving';
  if (water > 90) statusKey = 'overwatered';
  else if (!needsLightNow && light < 20) statusKey = 'germinating-dark-ok';
  else if (needsLightNow && light < 30) statusKey = 'low-light';

  return {
    stage,
    germinated: true,
    rootLength,
    stemHeight,
    leafCount,
    healthScore,
    statusKey,
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
