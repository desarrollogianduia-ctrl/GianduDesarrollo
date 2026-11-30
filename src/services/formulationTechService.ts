/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Ingredient, Recipe } from '../types';
import { INITIAL_INGREDIENTS } from '../utils/initialData';

export interface FormulationLineTech {
  name: string;
  amount: number;
  percentByWeight: number;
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
  solidsPercent: number;
  waterPercent: number;
  fatPercent: number;
  sugarsPercent: number;
  proteinPercent: number;
  msnfPercent: number;
  otherSolidsPercent: number;
  pac: number;
  pod: number;
  isIceCreamProfile: boolean;
  lines: FormulationLineTech[];
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

export function resolveIngredient(
  ingredientId: string,
  note: string | undefined,
  ingredientsDb: Ingredient[],
): Ingredient | undefined {
  const targetQuery = normalize(
    note || (typeof ingredientId === 'string' && !ingredientId.startsWith('ing_') ? ingredientId : ''),
  );

  let ing = ingredientsDb.find((i) => i.id === ingredientId);
  if (!ing) ing = INITIAL_INGREDIENTS.find((i) => i.id === ingredientId);

  if (!ing && targetQuery) {
    ing =
      ingredientsDb.find((i) => normalize(i.name) === targetQuery) ||
      INITIAL_INGREDIENTS.find((i) => normalize(i.name) === targetQuery) ||
      ingredientsDb.find(
        (i) => normalize(i.name).includes(targetQuery) || targetQuery.includes(normalize(i.name)),
      ) ||
      INITIAL_INGREDIENTS.find(
        (i) => normalize(i.name).includes(targetQuery) || targetQuery.includes(normalize(i.name)),
      );
  }

  if (!ing && ingredientId) {
    const catalogItem = INITIAL_INGREDIENTS.find((i) => i.id === ingredientId);
    if (catalogItem) {
      ing =
        ingredientsDb.find((i) => normalize(i.name) === normalize(catalogItem.name)) ||
        catalogItem;
    }
  }

  return ing;
}

function estimatePacPodFactors(ing: Ingredient): { pac: number; pod: number } {
  const name = normalize(ing.name || '');
  const sugarsPer100 = Number(ing.totalSugars ?? ing.sugars ?? 0);

  // Explicit overrides take precedence
  const hasExplicitPac = typeof ing.pacFactor === 'number' && !Number.isNaN(ing.pacFactor);
  const hasExplicitPod = typeof ing.podFactor === 'number' && !Number.isNaN(ing.podFactor);
  if (hasExplicitPac && hasExplicitPod) {
    return { pac: ing.pacFactor!, pod: ing.podFactor! };
  }

  let estPac = 0;
  let estPod = 0;

  if (name.includes('dextrosa')) {
    estPac = 1.9;
    estPod = 0.7;
  } else if (name.includes('fructosa')) {
    estPac = 1.9;
    estPod = 1.7;
  } else if (name.includes('invertido')) {
    estPac = 1.9;
    estPod = 1.3;
  } else if (name.includes('glucosa')) {
    estPac = 0.8;
    estPod = 0.4;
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
  } else if (name.includes('alcohol') || name.includes('ron') || name.includes('whisky') || name.includes('licor')) {
    estPac = 3.0;
    estPod = 0.2;
  } else if (ing.functionalGroup === 'azucares' || name.includes('azucar') || name.includes('sacarosa')) {
    estPac = sugarsPer100 > 0 ? sugarsPer100 / 100 : 1.0;
    estPod = sugarsPer100 > 0 ? sugarsPer100 / 100 : 1.0;
  } else if (ing.functionalGroup === 'lacteos') {
    // Lactose & milk salts contribute modest freezing point depression (~0.9 per g of sugar/MSNF fraction)
    const lactoseFrac = sugarsPer100 / 100;
    estPac = lactoseFrac * 1.0;
    estPod = lactoseFrac * 0.16;
  } else if (sugarsPer100 > 0) {
    // Fruits, pastes, chocolates, dulce de leche: sugars present contribute ~1.0 PAC/POD per g of sugar
    estPac = sugarsPer100 / 100;
    estPod = sugarsPer100 / 100;
  }

  return {
    pac: hasExplicitPac ? ing.pacFactor! : estPac,
    pod: hasExplicitPod ? ing.podFactor! : estPod,
  };
}

function estimateIngredientSolidsPercent(ing: Ingredient): number {
  if (typeof ing.solidsPercent === 'number' && !Number.isNaN(ing.solidsPercent)) {
    return Math.min(100, Math.max(0, ing.solidsPercent));
  }
  const name = normalize(ing.name || '');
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
  const name = normalize(ing.name || '');
  return (
    name.includes('leche') ||
    name.includes('crema') ||
    name.includes('yogur') ||
    name.includes('suero') ||
    name.includes('mascarpone') ||
    name.includes('queso') ||
    name.includes('manteca') ||
    name.includes('ricota')
  );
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

  let totalSolidsG = 0;
  let totalFatG = 0;
  let totalSugarsG = 0;
  let totalProteinG = 0;
  let totalMsnfG = 0;
  let totalPacScore = 0;
  let totalPodScore = 0;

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
        totalSolidsG += subTech.solidsPercent * ratio;
        totalFatG += subTech.fatPercent * ratio;
        totalSugarsG += subTech.sugarsPercent * ratio;
        totalProteinG += subTech.proteinPercent * ratio;
        totalMsnfG += subTech.msnfPercent * ratio;
        const pacContrib = subTech.pac * ratio;
        const podContrib = subTech.pod * ratio;
        totalPacScore += pacContrib;
        totalPodScore += podContrib;

        lines.push({
          name: subRecipe.name,
          amount,
          percentByWeight: pctByWeight,
          costContribution: costContrib,
          hasCost: subHasCost,
          solidsPercent: subTech.solidsPercent,
          pacContribution: pacContrib,
          podContribution: podContrib,
          isSubRecipe: true,
        });
        return;
      }

      lines.push({
        name: subRecipe?.name || ri.note || 'Sub-receta sin referencia',
        amount,
        percentByWeight: pctByWeight,
        costContribution: 0,
        hasCost: false,
        solidsPercent: 0,
        pacContribution: 0,
        podContribution: 0,
        isSubRecipe: true,
      });
      return;
    }

    const ing = resolveIngredient(ri.ingredientId, ri.note, ingredientsDb);
    if (!ing) {
      lines.push({
        name: ri.note || 'Ingrediente sin referencia',
        amount,
        percentByWeight: pctByWeight,
        costContribution: 0,
        hasCost: false,
        solidsPercent: 0,
        pacContribution: 0,
        podContribution: 0,
        isSubRecipe: false,
      });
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
    const ingFatPct = Number(ing.totalFats) || 0;
    const ingSugarsPct = Number(ing.totalSugars ?? ing.sugars ?? 0);
    const ingProteinPct = Number(ing.proteins) || 0;
    const ingMsnfPct = isDairyIngredient(ing)
      ? Math.max(0, ingSolidsPct - ingFatPct)
      : 0;

    totalSolidsG += ingSolidsPct * factor;
    totalFatG += ingFatPct * factor;
    totalSugarsG += ingSugarsPct * factor;
    totalProteinG += ingProteinPct * factor;
    totalMsnfG += ingMsnfPct * factor;

    const { pac, pod } = estimatePacPodFactors(ing);
    const pacContrib = amount * pac;
    const podContrib = amount * pod;
    totalPacScore += pacContrib;
    totalPodScore += podContrib;

    lines.push({
      name: ing.name,
      amount,
      percentByWeight: pctByWeight,
      costContribution: costContrib,
      hasCost,
      solidsPercent: ingSolidsPct,
      pacContribution: pacContrib,
      podContribution: podContrib,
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
  const waterPercent = Math.max(0, 100 - solidsPercent);
  const fatPercent = safeYield > 0 ? (totalFatG / safeYield) * 100 : 0;
  const sugarsPercent = safeYield > 0 ? (totalSugarsG / safeYield) * 100 : 0;
  const proteinPercent = safeYield > 0 ? (totalProteinG / safeYield) * 100 : 0;
  const msnfPercent = safeYield > 0 ? (totalMsnfG / safeYield) * 100 : 0;
  const otherSolidsPercent = Math.max(0, solidsPercent - fatPercent - sugarsPercent - msnfPercent);

  const pac = safeYield > 0 ? (totalPacScore / safeYield) * 100 : 0;
  const pod = safeYield > 0 ? (totalPodScore / safeYield) * 100 : 0;

  const lowerName = normalize(recipe.name || '');
  const isIceCreamProfile =
    recipe.category === 'helados' ||
    recipe.category === 'paletas' ||
    recipe.category === 'popolo' ||
    lowerName.includes('helado') ||
    lowerName.includes('paleta') ||
    lowerName.includes('sorbete') ||
    lowerName.includes('crema helada');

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
    solidsPercent,
    waterPercent,
    fatPercent,
    sugarsPercent,
    proteinPercent,
    msnfPercent,
    otherSolidsPercent,
    pac,
    pod,
    isIceCreamProfile,
    lines,
  };
}
