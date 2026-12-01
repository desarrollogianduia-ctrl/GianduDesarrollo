/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IceCreamBalanceProfileId, Ingredient, Recipe } from '../types';
import { INITIAL_INGREDIENTS } from '../utils/initialData';

export interface BalanceRange {
  min: number;
  max: number;
}

export interface BalanceProfileConfig {
  id: IceCreamBalanceProfileId;
  label: string;
  shortLabel: string;
  serviceTemp: string;
  description: string;
  strictChecks: boolean;
  targets: {
    fatPercent: BalanceRange;
    snglPercent: BalanceRange;
    proteinPercent: BalanceRange;
    lactosePercent: BalanceRange;
    lactoseOverWaterPercent: BalanceRange;
    sugarsPercent: BalanceRange;
    solidsPercent: BalanceRange;
    waterPercent: BalanceRange;
    pac: BalanceRange;
    pacAssoluto: BalanceRange;
    pod: BalanceRange;
  };
}

export const BALANCE_PROFILES: BalanceProfileConfig[] = [
  {
    id: 'artesanal_leche',
    label: 'Helado Artesanal (Vitrina)',
    shortLabel: 'Artesanal',
    serviceTemp: '-12°C a -14°C',
    description: 'Cremas heladas de vitrina con equilibrio clásico de cuerpo, textura y espatulabilidad.',
    strictChecks: true,
    targets: {
      fatPercent: { min: 6.0, max: 10.0 },
      snglPercent: { min: 9.0, max: 12.0 },
      proteinPercent: { min: 3.2, max: 4.6 },
      lactosePercent: { min: 4.8, max: 7.2 },
      lactoseOverWaterPercent: { min: 0, max: 11.0 },
      sugarsPercent: { min: 16.0, max: 21.0 },
      solidsPercent: { min: 35.0, max: 42.0 },
      waterPercent: { min: 58.0, max: 65.0 },
      pac: { min: 23.0, max: 28.0 },
      pacAssoluto: { min: 37.0, max: 44.0 },
      pod: { min: 15.0, max: 20.0 },
    },
  },
  {
    id: 'soft',
    label: 'Helado Soft (Máquina Soft)',
    shortLabel: 'Soft',
    serviceTemp: '-6°C a -8°C',
    description: 'Mix fluido para máquina soft: menor grasa y PAC moderado para salida firme sin mantecado excesivo.',
    strictChecks: true,
    targets: {
      fatPercent: { min: 3.5, max: 6.5 },
      snglPercent: { min: 9.5, max: 12.0 },
      proteinPercent: { min: 3.5, max: 4.6 },
      lactosePercent: { min: 4.8, max: 7.0 },
      lactoseOverWaterPercent: { min: 0, max: 11.0 },
      sugarsPercent: { min: 13.0, max: 17.5 },
      solidsPercent: { min: 30.0, max: 35.0 },
      waterPercent: { min: 65.0, max: 70.0 },
      pac: { min: 17.0, max: 22.0 },
      pacAssoluto: { min: 25.0, max: 33.0 },
      pod: { min: 13.0, max: 17.5 },
    },
  },
  {
    id: 'sorbete_agua',
    label: 'Sorbete / Base Agua / Fruta',
    shortLabel: 'Sorbete',
    serviceTemp: '-12°C a -14°C',
    description: 'Fórmulas sin lácteos ni grasa láctea, sostenidas por sólidos de fruta, azúcares y estabilizantes.',
    strictChecks: true,
    targets: {
      fatPercent: { min: 0.0, max: 2.0 },
      snglPercent: { min: 0.0, max: 0.5 },
      proteinPercent: { min: 0.0, max: 1.0 },
      lactosePercent: { min: 0.0, max: 0.5 },
      lactoseOverWaterPercent: { min: 0, max: 1.0 },
      sugarsPercent: { min: 24.0, max: 30.0 },
      solidsPercent: { min: 27.0, max: 34.0 },
      waterPercent: { min: 66.0, max: 73.0 },
      pac: { min: 24.0, max: 29.0 },
      pacAssoluto: { min: 35.0, max: 42.0 },
      pod: { min: 20.0, max: 26.0 },
    },
  },
  {
    id: 'paletas',
    label: 'Paletas / Impulso (-18°C)',
    shortLabel: 'Paletas',
    serviceTemp: '-16°C a -18°C',
    description: 'Mayor PAC para mordida amable en freezer de impulso sin perder estructura al desmolde.',
    strictChecks: true,
    targets: {
      fatPercent: { min: 4.0, max: 9.5 },
      snglPercent: { min: 8.0, max: 11.5 },
      proteinPercent: { min: 2.8, max: 4.4 },
      lactosePercent: { min: 4.0, max: 7.0 },
      lactoseOverWaterPercent: { min: 0, max: 11.0 },
      sugarsPercent: { min: 17.0, max: 23.0 },
      solidsPercent: { min: 34.0, max: 41.0 },
      waterPercent: { min: 59.0, max: 66.0 },
      pac: { min: 24.0, max: 30.0 },
      pacAssoluto: { min: 38.0, max: 46.0 },
      pod: { min: 16.0, max: 22.0 },
    },
  },
  {
    id: 'base_blanca',
    label: 'Base Blanca / Jarabe Madre',
    shortLabel: 'Base Blanca',
    serviceTemp: 'Pre-ensamble',
    description: 'Mix neutro base para recibir pastas oleosas, chocolates, pulpas o inclusiones en bacha.',
    strictChecks: true,
    targets: {
      fatPercent: { min: 5.5, max: 9.0 },
      snglPercent: { min: 10.0, max: 13.0 },
      proteinPercent: { min: 3.6, max: 4.9 },
      lactosePercent: { min: 5.0, max: 7.2 },
      lactoseOverWaterPercent: { min: 0, max: 11.0 },
      sugarsPercent: { min: 16.0, max: 20.0 },
      solidsPercent: { min: 34.0, max: 39.0 },
      waterPercent: { min: 61.0, max: 66.0 },
      pac: { min: 22.5, max: 26.5 },
      pacAssoluto: { min: 36.0, max: 42.0 },
      pod: { min: 15.5, max: 19.0 },
    },
  },
  {
    id: 'pasteleria_otro',
    label: 'Pastelería / Chocolatería / Libre',
    shortLabel: 'Libre',
    serviceTemp: 'Sin restricción',
    description: 'Muestra composición completa de sólidos, agua, grasas, azúcares y costeo sin alertas de vitrina.',
    strictChecks: false,
    targets: {
      fatPercent: { min: 0, max: 100 },
      snglPercent: { min: 0, max: 100 },
      proteinPercent: { min: 0, max: 100 },
      lactosePercent: { min: 0, max: 100 },
      lactoseOverWaterPercent: { min: 0, max: 100 },
      sugarsPercent: { min: 0, max: 100 },
      solidsPercent: { min: 0, max: 100 },
      waterPercent: { min: 0, max: 100 },
      pac: { min: 0, max: 200 },
      pacAssoluto: { min: 0, max: 300 },
      pod: { min: 0, max: 200 },
    },
  },
];

export const normalizeTechString = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

export function resolveBalanceProfileId(recipe: Recipe): IceCreamBalanceProfileId {
  if (recipe.balanceProfile) return recipe.balanceProfile;

  const lowerName = normalizeTechString(recipe.name || '');
  if (lowerName.includes('soft')) return 'soft';
  if (lowerName.includes('sorbete') || lowerName.includes('al agua')) return 'sorbete_agua';
  if (recipe.category === 'paletas' || lowerName.includes('paleta')) return 'paletas';
  if (
    recipe.type === 'base' &&
    (lowerName.includes('base') || lowerName.includes('blanca') || lowerName.includes('jarabe'))
  ) {
    return 'base_blanca';
  }
  if (
    recipe.category === 'helados' ||
    recipe.category === 'vitrina' ||
    recipe.category === 'popolo' ||
    lowerName.includes('helado') ||
    lowerName.includes('crema')
  ) {
    return 'artesanal_leche';
  }
  if (recipe.category === 'pasteleria' || recipe.category === 'chocolateria') {
    return 'pasteleria_otro';
  }
  return 'artesanal_leche';
}

export function getBalanceProfileConfig(
  id: IceCreamBalanceProfileId,
): BalanceProfileConfig {
  return (
    BALANCE_PROFILES.find((p) => p.id === id) || BALANCE_PROFILES[0]
  );
}

export interface FormulationLineTech {
  name: string;
  amount: number;
  percentByWeight: number;
  fatG: number;
  snglG: number;
  proteinG: number;
  lactoseG: number;
  sugarsG: number;
  otherSolidsG: number;
  solidsG: number;
  waterG: number;
  pacPoints: number;
  podPoints: number;
  costContribution: number;
  hasCost: boolean;
  solidsPercent: number;
  pacContribution: number;
  podContribution: number;
  isSubRecipe: boolean;
}

export interface FormulationTechAnalysis {
  totalBatchWeight: number;
  finalYield: number;
  totalBatchCost: number;
  costPerKg: number;
  costPer100g: number;
  costPerServing: number;
  costedIngredientsCount: number;
  totalIngredientsCount: number;
  costCoveragePercent: number;
  // Batch totals (Master Excel TOTAL row)
  totalFatG: number;
  totalSnglG: number;
  totalProteinG: number;
  totalLactoseG: number;
  totalSugarsG: number;
  totalOtherSolidsG: number;
  totalSolidsG: number;
  totalWaterG: number;
  totalPacPoints: number;
  totalPodPoints: number;
  // Percentage row (Master Excel % row)
  solidsPercent: number;
  waterPercent: number;
  fatPercent: number;
  sugarsPercent: number;
  proteinPercent: number;
  snglPercent: number;
  msnfPercent: number; // Alias for snglPercent
  lactosePercent: number;
  otherSolidsPercent: number;
  pac: number; // % PAC in mix (e.g. 25.0)
  pod: number; // % POD in mix (e.g. 17.3)
  // Special Master Excel indices
  pacAssoluto: number; // (totalPacPoints / totalWaterG) * 100
  lactoseOverWaterPercent: number; // (totalLactoseG / totalWaterG) * 100
  // Profile
  profileId: IceCreamBalanceProfileId;
  profileConfig: BalanceProfileConfig;
  isIceCreamProfile: boolean;
  lines: FormulationLineTech[];
}

export function resolveIngredient(
  ingredientId: string,
  note: string | undefined,
  ingredientsDb: Ingredient[],
): Ingredient | undefined {
  const targetQuery = normalizeTechString(
    note || (typeof ingredientId === 'string' && !ingredientId.startsWith('ing_') ? ingredientId : ''),
  );

  let ing = ingredientsDb.find((i) => i.id === ingredientId);
  if (!ing) ing = INITIAL_INGREDIENTS.find((i) => i.id === ingredientId);

  if (!ing && targetQuery) {
    ing =
      ingredientsDb.find((i) => normalizeTechString(i.name) === targetQuery) ||
      INITIAL_INGREDIENTS.find((i) => normalizeTechString(i.name) === targetQuery) ||
      ingredientsDb.find(
        (i) =>
          normalizeTechString(i.name).includes(targetQuery) ||
          targetQuery.includes(normalizeTechString(i.name)),
      ) ||
      INITIAL_INGREDIENTS.find(
        (i) =>
          normalizeTechString(i.name).includes(targetQuery) ||
          targetQuery.includes(normalizeTechString(i.name)),
      );
  }

  if (!ing && ingredientId) {
    const catalogItem = INITIAL_INGREDIENTS.find((i) => i.id === ingredientId);
    if (catalogItem) {
      ing =
        ingredientsDb.find((i) => normalizeTechString(i.name) === normalizeTechString(catalogItem.name)) ||
        catalogItem;
    }
  }

  return ing;
}

function estimateIngredientSolidsPercent(ing: Ingredient): number {
  if (typeof ing.solidsPercent === 'number' && !Number.isNaN(ing.solidsPercent)) {
    return Math.min(100, Math.max(0, ing.solidsPercent));
  }
  const name = normalizeTechString(ing.name || '');
  if (name === 'agua' || name.startsWith('agua ')) return 0;

  const carbs = Number(ing.carbs) || 0;
  const proteins = Number(ing.proteins) || 0;
  const fats = Number(ing.totalFats) || 0;
  const fiber = Number(ing.fiber) || 0;
  const sodiumG = (Number(ing.sodium) || 0) / 1000;
  const macroSum = carbs + proteins + fats + fiber + sodiumG;

  return Math.min(100, Math.max(0, macroSum));
}

function isDairyIngredient(ing: Ingredient): boolean {
  if (ing.functionalGroup === 'lacteos') return true;
  const name = normalizeTechString(ing.name || '');
  return (
    name.includes('leche') ||
    name.includes('crema') ||
    name.includes('yogur') ||
    name.includes('suero') ||
    name.includes('mascarpone') ||
    name.includes('queso') ||
    name.includes('manteca') ||
    name.includes('ricota') ||
    name.includes('ricotta') ||
    name.includes('dulce de leche')
  );
}

function estimatePacPodFactors(
  ing: Ingredient,
  lactosePct: number,
  nonLactoseSugarsPct: number,
): { pac: number; pod: number } {
  const name = normalizeTechString(ing.name || '');

  const hasExplicitPac = typeof ing.pacFactor === 'number' && !Number.isNaN(ing.pacFactor);
  const hasExplicitPod = typeof ing.podFactor === 'number' && !Number.isNaN(ing.podFactor);
  if (hasExplicitPac && hasExplicitPod) {
    return { pac: ing.pacFactor!, pod: ing.podFactor! };
  }

  let estPac = 0;
  let estPod = 0;

  if (name.includes('dextrosa')) {
    if (name.includes('anhidr')) {
      estPac = 1.9;
      estPod = 0.8;
    } else {
      // Dextrosa monohidrato (Master Excel: 21g -> PAC 35.94, POD 15.5)
      estPac = 1.71;
      estPod = 0.74;
    }
  } else if (name.includes('fructosa')) {
    estPac = 1.9;
    estPod = 1.7;
  } else if (name.includes('invertido')) {
    estPac = 1.9;
    estPod = 1.3;
  } else if (name.includes('glucosa')) {
    if (name.includes('38')) {
      estPac = 0.56;
      estPod = 0.27;
    } else if (name.includes('30')) {
      estPac = 0.45;
      estPod = 0.22;
    } else {
      estPac = 0.7;
      estPod = 0.35;
    }
  } else if (name.includes('miel')) {
    estPac = 1.5;
    estPod = 1.3;
  } else if (name.includes('maltodextrina')) {
    estPac = 0.4;
    estPod = 0.15;
  } else if (name.includes('eritritol')) {
    estPac = 2.8;
    estPod = 0.7;
  } else if (name.includes('xilitol')) {
    estPac = 2.2;
    estPod = 1.0;
  } else if (name.includes('sorbitol')) {
    estPac = 1.9;
    estPod = 0.6;
  } else if (name.includes('sal') && !name.includes('salsa')) {
    estPac = 5.8;
    estPod = 0;
  } else if (
    name.includes('alcohol') ||
    name.includes('ron') ||
    name.includes('whisky') ||
    name.includes('licor') ||
    name.includes('marsala') ||
    name.includes('destilado')
  ) {
    estPac = 3.0;
    estPod = 0.2;
  } else if (ing.functionalGroup === 'neutros' || name.includes('neutro')) {
    // Base portadora dextrosa/azúcares de neutros estándar (5g -> PAC 1.05, POD 0.41)
    estPac = nonLactoseSugarsPct > 0 ? nonLactoseSugarsPct / 100 : 0.21;
    estPod = nonLactoseSugarsPct > 0 ? nonLactoseSugarsPct / 100 : 0.08;
  } else if (isDairyIngredient(ing)) {
    // Master Excel rule: Lactosa aporta 1.00 PAC y 0.16 POD; azúcares añadidos (DDL/condensada) aportan ~1.00 PAC/POD
    estPac = lactosePct / 100 + nonLactoseSugarsPct / 100;
    estPod = (lactosePct / 100) * 0.16 + nonLactoseSugarsPct / 100;
  } else if (ing.functionalGroup === 'azucares' || name.includes('azucar') || name.includes('sacarosa')) {
    estPac = nonLactoseSugarsPct > 0 ? nonLactoseSugarsPct / 100 : 1.0;
    estPod = nonLactoseSugarsPct > 0 ? nonLactoseSugarsPct / 100 : 1.0;
  } else if (nonLactoseSugarsPct > 0) {
    estPac = nonLactoseSugarsPct / 100;
    estPod = nonLactoseSugarsPct / 100;
  }

  return {
    pac: hasExplicitPac ? ing.pacFactor! : estPac,
    pod: hasExplicitPod ? ing.podFactor! : estPod,
  };
}

export function calculateFormulationTech(
  recipe: Recipe,
  ingredientsDb: Ingredient[],
  allRecipes: Recipe[] = [],
  visitedIds: Set<string> = new Set(),
): FormulationTechAnalysis {
  const totalBatchWeight = (recipe.ingredients || []).reduce(
    (sum, ri) => sum + (Number(ri.amount) || 0),
    0,
  );
  const safeWeight = totalBatchWeight > 0 ? totalBatchWeight : 1;
  const finalYield =
    recipe.finalYield && Number(recipe.finalYield) > 0
      ? Number(recipe.finalYield)
      : totalBatchWeight;
  const safeYield = finalYield > 0 ? finalYield : safeWeight;
  const safeServing =
    recipe.servingSize && Number(recipe.servingSize) > 0
      ? Number(recipe.servingSize)
      : 60;

  let totalBatchCost = 0;
  let costedIngredientsCount = 0;
  const totalIngredientsCount = (recipe.ingredients || []).length;

  let totalFatG = 0;
  let totalSnglG = 0;
  let totalProteinG = 0;
  let totalLactoseG = 0;
  let totalSugarsG = 0;
  let totalOtherSolidsG = 0;
  let totalSolidsG = 0;
  let totalWaterG = 0;
  let totalPacPoints = 0;
  let totalPodPoints = 0;

  const lines: FormulationLineTech[] = [];
  const nextVisited = new Set(visitedIds);
  if (recipe.id) nextVisited.add(recipe.id);

  (recipe.ingredients || []).forEach((ri) => {
    const amount = Number(ri.amount) || 0;
    const pctByWeight = totalBatchWeight > 0 ? (amount / totalBatchWeight) * 100 : 0;

    if (ri.isRecipe) {
      const subRecipe = allRecipes.find((r) => r.id === ri.ingredientId);
      if (subRecipe && !nextVisited.has(subRecipe.id)) {
        const subTech = calculateFormulationTech(
          subRecipe,
          ingredientsDb,
          allRecipes,
          nextVisited,
        );
        const subHasCost = subTech.costedIngredientsCount > 0;
        const costContrib = subHasCost ? (amount / 1000) * subTech.costPerKg : 0;
        if (subHasCost) {
          totalBatchCost += costContrib;
          costedIngredientsCount += 1;
        }

        const ratio = amount / 100;
        const fatG = subTech.fatPercent * ratio;
        const snglG = subTech.snglPercent * ratio;
        const proteinG = subTech.proteinPercent * ratio;
        const lactoseG = subTech.lactosePercent * ratio;
        const sugarsG = subTech.sugarsPercent * ratio;
        const otherSolidsG = subTech.otherSolidsPercent * ratio;
        const solidsG = subTech.solidsPercent * ratio;
        const waterG = subTech.waterPercent * ratio;
        const pacPoints = subTech.pac * ratio;
        const podPoints = subTech.pod * ratio;

        totalFatG += fatG;
        totalSnglG += snglG;
        totalProteinG += proteinG;
        totalLactoseG += lactoseG;
        totalSugarsG += sugarsG;
        totalOtherSolidsG += otherSolidsG;
        totalSolidsG += solidsG;
        totalWaterG += waterG;
        totalPacPoints += pacPoints;
        totalPodPoints += podPoints;

        lines.push({
          name: subRecipe.name,
          amount,
          percentByWeight: pctByWeight,
          fatG,
          snglG,
          proteinG,
          lactoseG,
          sugarsG,
          otherSolidsG,
          solidsG,
          waterG,
          pacPoints,
          podPoints,
          costContribution: costContrib,
          hasCost: subHasCost,
          solidsPercent: subTech.solidsPercent,
          pacContribution: pacPoints,
          podContribution: podPoints,
          isSubRecipe: true,
        });
        return;
      }

      lines.push({
        name: subRecipe?.name || ri.note || 'Sub-receta sin referencia',
        amount,
        percentByWeight: pctByWeight,
        fatG: 0,
        snglG: 0,
        proteinG: 0,
        lactoseG: 0,
        sugarsG: 0,
        otherSolidsG: 0,
        solidsG: 0,
        waterG: amount,
        pacPoints: 0,
        podPoints: 0,
        costContribution: 0,
        hasCost: false,
        solidsPercent: 0,
        pacContribution: 0,
        podContribution: 0,
        isSubRecipe: true,
      });
      totalWaterG += amount;
      return;
    }

    const ing = resolveIngredient(ri.ingredientId, ri.note, ingredientsDb);
    if (!ing) {
      lines.push({
        name: ri.note || 'Ingrediente sin referencia',
        amount,
        percentByWeight: pctByWeight,
        fatG: 0,
        snglG: 0,
        proteinG: 0,
        lactoseG: 0,
        sugarsG: 0,
        otherSolidsG: 0,
        solidsG: 0,
        waterG: amount,
        pacPoints: 0,
        podPoints: 0,
        costContribution: 0,
        hasCost: false,
        solidsPercent: 0,
        pacContribution: 0,
        podContribution: 0,
        isSubRecipe: false,
      });
      totalWaterG += amount;
      return;
    }

    const hasCost = typeof ing.costPerKg === 'number' && ing.costPerKg > 0;
    const costContrib = hasCost ? (amount / 1000) * (ing.costPerKg || 0) : 0;
    if (hasCost) {
      totalBatchCost += costContrib;
      costedIngredientsCount += 1;
    }

    const factor = amount / 100;
    const ingSolidsPct = estimateIngredientSolidsPercent(ing);
    const ingWaterPct = Math.max(0, 100 - ingSolidsPct);
    const ingFatPct = Number(ing.totalFats) || 0;
    const ingSugarsPct = Number(ing.totalSugars ?? ing.sugars ?? 0);
    const ingAddedSugarsPct = Number(ing.addedSugars ?? 0);
    const ingProteinPct = Number(ing.proteins) || 0;

    const dairy = isDairyIngredient(ing);
    const hasExplicitSngl = typeof ing.snglPercent === 'number' && !Number.isNaN(ing.snglPercent);
    const hasExplicitLactose = typeof ing.lactosePercent === 'number' && !Number.isNaN(ing.lactosePercent);

    // Separar Lactosa (de lácteos) vs Azúcares no-lactosa (Sacarosa, Dextrosa, Glucosa, etc.)
    const nonLactoseSugarsPct = dairy
      ? Math.min(ingSugarsPct, ingAddedSugarsPct)
      : ingSugarsPct;

    const snglPct = hasExplicitSngl
      ? Math.max(0, ing.snglPercent!)
      : dairy
        ? Math.max(0, ingSolidsPct - ingFatPct - nonLactoseSugarsPct)
        : 0;

    const lactosePct = hasExplicitLactose
      ? Math.max(0, ing.lactosePercent!)
      : dairy
        ? ingSugarsPct > 0
          ? Math.max(0, ingSugarsPct - nonLactoseSugarsPct)
          : snglPct * 0.52
        : 0;

    const otherSolidsPct = Math.max(
      0,
      ingSolidsPct - ingFatPct - snglPct - nonLactoseSugarsPct,
    );

    const fatG = ingFatPct * factor;
    const snglG = snglPct * factor;
    const proteinG = ingProteinPct * factor;
    const lactoseG = lactosePct * factor;
    const sugarsG = nonLactoseSugarsPct * factor;
    const otherSolidsG = otherSolidsPct * factor;
    const solidsG = ingSolidsPct * factor;
    const waterG = ingWaterPct * factor;

    const { pac, pod } = estimatePacPodFactors(ing, lactosePct, nonLactoseSugarsPct);
    const pacPoints = amount * pac;
    const podPoints = amount * pod;

    totalFatG += fatG;
    totalSnglG += snglG;
    totalProteinG += proteinG;
    totalLactoseG += lactoseG;
    totalSugarsG += sugarsG;
    totalOtherSolidsG += otherSolidsG;
    totalSolidsG += solidsG;
    totalWaterG += waterG;
    totalPacPoints += pacPoints;
    totalPodPoints += podPoints;

    lines.push({
      name: ing.name,
      amount,
      percentByWeight: pctByWeight,
      fatG,
      snglG,
      proteinG,
      lactoseG,
      sugarsG,
      otherSolidsG,
      solidsG,
      waterG,
      pacPoints,
      podPoints,
      costContribution: costContrib,
      hasCost,
      solidsPercent: ingSolidsPct,
      pacContribution: pacPoints,
      podContribution: podPoints,
      isSubRecipe: false,
    });
  });

  const costPer100g = safeYield > 0 ? (totalBatchCost / safeYield) * 100 : 0;
  const costPerKg = costPer100g * 10;
  const costPerServing = (costPer100g / 100) * safeServing;
  const costCoveragePercent =
    totalIngredientsCount > 0
      ? Math.round((costedIngredientsCount / totalIngredientsCount) * 100)
      : 0;

  const solidsPercent = safeYield > 0 ? Math.min(100, (totalSolidsG / safeYield) * 100) : 0;
  const waterPercent = safeYield > 0 ? Math.max(0, (totalWaterG / safeYield) * 100) : 0;
  const fatPercent = safeYield > 0 ? (totalFatG / safeYield) * 100 : 0;
  const sugarsPercent = safeYield > 0 ? (totalSugarsG / safeYield) * 100 : 0;
  const proteinPercent = safeYield > 0 ? (totalProteinG / safeYield) * 100 : 0;
  const snglPercent = safeYield > 0 ? (totalSnglG / safeYield) * 100 : 0;
  const lactosePercent = safeYield > 0 ? (totalLactoseG / safeYield) * 100 : 0;
  const otherSolidsPercent = safeYield > 0 ? (totalOtherSolidsG / safeYield) * 100 : 0;

  const pac = safeYield > 0 ? (totalPacPoints / safeYield) * 100 : 0;
  const pod = safeYield > 0 ? (totalPodPoints / safeYield) * 100 : 0;

  // Índices críticos de Master_corregido:
  // P.A.C. Assoluto = (PAC Total / Agua Total) * 100
  // Lactosa sobre agua / helado = (Lactosa Total / Agua Total) * 100
  const pacAssoluto = totalWaterG > 0.01 ? (totalPacPoints / totalWaterG) * 100 : 0;
  const lactoseOverWaterPercent =
    totalWaterG > 0.01 ? (totalLactoseG / totalWaterG) * 100 : 0;

  const profileId = resolveBalanceProfileId(recipe);
  const profileConfig = getBalanceProfileConfig(profileId);
  const isIceCreamProfile = profileConfig.strictChecks;

  return {
    totalBatchWeight,
    finalYield,
    totalBatchCost,
    costPerKg,
    costPer100g,
    costPerServing,
    costedIngredientsCount,
    totalIngredientsCount,
    costCoveragePercent,
    totalFatG,
    totalSnglG,
    totalProteinG,
    totalLactoseG,
    totalSugarsG,
    totalOtherSolidsG,
    totalSolidsG,
    totalWaterG,
    totalPacPoints,
    totalPodPoints,
    solidsPercent,
    waterPercent,
    fatPercent,
    sugarsPercent,
    proteinPercent,
    snglPercent,
    msnfPercent: snglPercent,
    lactosePercent,
    otherSolidsPercent,
    pac,
    pod,
    pacAssoluto,
    lactoseOverWaterPercent,
    profileId,
    profileConfig,
    isIceCreamProfile,
    lines,
  };
}
