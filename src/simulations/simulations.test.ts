import { describe, expect, it } from 'vitest';
import {
  createInitialWaterCycleState,
  stepWaterCycle,
  type WaterCycleParams,
} from './waterCycleModel';
import {
  calculatePeakEruptionPotential,
  createInitialVolcanoState,
  stepVolcano,
} from './volcanoModel';
import { evaluatePlantGrowth } from './plantGrowthModel';

describe('Water Cycle Scientific Model', () => {
  it('never produces rain from cooling alone when there is no water or vapor', () => {
    const params: WaterCycleParams = {
      waterAvailability: 0,
      heatingIntensity: 0,
      coolingIntensity: 100,
      ambientTempC: 10,
    };
    let state = createInitialWaterCycleState(params);
    for (let i = 0; i < 120; i++) {
      state = stepWaterCycle(state, params, 0.1);
    }
    expect(state.evaporationRate).toBe(0);
    expect(state.precipitationRate).toBe(0);
    expect(state.collectionTotal).toBe(0);
  });

  it('produces evaporation, condensation, and precipitation when water, heat, and cooling are active', () => {
    const params: WaterCycleParams = {
      waterAvailability: 90,
      heatingIntensity: 85,
      coolingIntensity: 85,
      ambientTempC: 26,
    };
    let state = createInitialWaterCycleState(params);
    let sawEvap = false;
    let sawRain = false;
    for (let i = 0; i < 180; i++) {
      state = stepWaterCycle(state, params, 0.1);
      if (state.evaporationRate > 0.2) sawEvap = true;
      if (state.precipitationRate > 0.1) sawRain = true;
    }
    expect(sawEvap).toBe(true);
    expect(sawRain).toBe(true);
    expect(state.collectionTotal).toBeGreaterThan(0);
  });
});

describe('Volcano Classroom Reaction Model', () => {
  it('produces zero eruption when either baking soda or vinegar is 0', () => {
    expect(
      calculatePeakEruptionPotential({
        bakingSodaGrams: 0,
        vinegarMl: 100,
        ventOpening: 0.5,
        coneSlopeDeg: 40,
      })
    ).toBe(0);

    expect(
      calculatePeakEruptionPotential({
        bakingSodaGrams: 40,
        vinegarMl: 0,
        ventOpening: 0.5,
        coneSlopeDeg: 40,
      })
    ).toBe(0);
  });

  it('produces a taller eruption with a narrower vent for the same reactants', () => {
    const narrow = calculatePeakEruptionPotential({
      bakingSodaGrams: 35,
      vinegarMl: 95,
      ventOpening: 0.3,
      coneSlopeDeg: 45,
    });
    const wide = calculatePeakEruptionPotential({
      bakingSodaGrams: 35,
      vinegarMl: 95,
      ventOpening: 0.9,
      coneSlopeDeg: 45,
    });
    expect(narrow).toBeGreaterThan(wide);
  });

  it('transitions from erupting to settled as fuel is consumed', () => {
    const params = {
      bakingSodaGrams: 30,
      vinegarMl: 90,
      ventOpening: 0.5,
      coneSlopeDeg: 45,
    };
    let state = { ...createInitialVolcanoState(), isReacting: true };
    let maxHeight = 0;
    for (let i = 0; i < 160; i++) {
      state = stepVolcano(state, params, 0.1);
      maxHeight = Math.max(maxHeight, state.eruptionHeight);
    }
    expect(maxHeight).toBeGreaterThan(0.8);
    expect(state.stage).toBe('settled');
  });
});

describe('Plant Growth Biological Model', () => {
  it('allows seed germination in 0% light when water and time are sufficient', () => {
    const state = evaluatePlantGrowth({
      waterAmount: 65,
      lightExposure: 0,
      soilQuality: 70,
      growthDay: 3,
    });
    expect(state.germinated).toBe(true);
    expect(state.rootLength).toBeGreaterThan(0);
    expect(state.statusKey).toBe('germinating-dark-ok');
  });

  it('prevents germination when soil is completely dry', () => {
    const state = evaluatePlantGrowth({
      waterAmount: 5,
      lightExposure: 90,
      soilQuality: 80,
      growthDay: 7,
    });
    expect(state.germinated).toBe(false);
    expect(state.stage).toBe('seed');
  });

  it('requires light after emergence for healthy mature plant development', () => {
    const sunny = evaluatePlantGrowth({
      waterAmount: 65,
      lightExposure: 85,
      soilQuality: 80,
      growthDay: 13,
    });
    const dark = evaluatePlantGrowth({
      waterAmount: 65,
      lightExposure: 5,
      soilQuality: 80,
      growthDay: 13,
    });
    expect(sunny.stage).toBe('mature');
    expect(sunny.healthScore).toBeGreaterThan(dark.healthScore);
    expect(sunny.leafCount).toBeGreaterThan(dark.leafCount);
  });
});
