/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  DevelopmentProject,
  IterationReason,
  Recipe,
  SensoryAnalysis,
} from '../types';

export interface IterationReasonOption {
  id: IterationReason;
  label: string;
  shortLabel: string;
  description: string;
  badgeClass: string;
}

export const ITERATION_REASON_OPTIONS: IterationReasonOption[] = [
  {
    id: 'ajuste_sabor',
    label: 'Ajuste de Sabor / Dulzor',
    shortLabel: 'Sabor / Dulzor',
    description: 'Balance de notas aromáticas, intensidad, acidez o dulzor.',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
  {
    id: 'textura_estructura',
    label: 'Textura / Estructura / PAC-POD',
    shortLabel: 'Textura / PAC-POD',
    description: 'Cremosidad, dureza en vitrina, fusión, cristales o cuerpo.',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  {
    id: 'cambio_insumo',
    label: 'Cambio de Insumo / Proveedor',
    shortLabel: 'Cambio Insumo',
    description: 'Reemplazo de materia prima por stock, calidad o proveedor.',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  {
    id: 'optimizacion_costo',
    label: 'Optimización de Costo',
    shortLabel: 'Costo',
    description: 'Reducción de costo por kg o mejora de rendimiento.',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  {
    id: 'proceso_planta',
    label: 'Ajuste de Proceso / Planta',
    shortLabel: 'Proceso / Planta',
    description: 'Adaptación a pasteurizadora, maduración, overrun o línea.',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  },
  {
    id: 'vida_util',
    label: 'Estabilidad / Vida Útil',
    shortLabel: 'Vida Útil',
    description: 'Sinéresis, conservación, recristalización o envasado.',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  {
    id: 'otro',
    label: 'Otro Motivo',
    shortLabel: 'Otro',
    description: 'Motivo específico detallado en las observaciones.',
    badgeClass: 'bg-white/10 text-white/70 border-white/20',
  },
];

export function getIterationReasonOption(
  reason?: IterationReason | string,
): IterationReasonOption | undefined {
  if (!reason) return undefined;
  return ITERATION_REASON_OPTIONS.find((o) => o.id === reason);
}

export function getSensoryDimensionAverage(
  sa?: SensoryAnalysis,
): number | null {
  if (!sa) return null;
  const scores = [
    sa.temperatureScore,
    sa.textureScore,
    sa.flavorScore,
    sa.hardnessScore,
    sa.decorationScore,
  ].filter((v): v is number => typeof v === 'number' && v >= 1 && v <= 5);

  if (scores.length > 0) {
    return scores.reduce((a, b) => a + b, 0) / scores.length;
  }
  if (typeof sa.overallScore === 'number' && sa.overallScore >= 1 && sa.overallScore <= 5) {
    return sa.overallScore;
  }
  return null;
}

export function hasSensoryData(sa?: SensoryAnalysis): boolean {
  if (!sa) return false;
  const hasText = Boolean(
    (sa.temperature || '').trim() ||
      (sa.texture || '').trim() ||
      (sa.flavor || '').trim() ||
      (sa.hardness || '').trim() ||
      (sa.decoration || '').trim(),
  );
  const hasScores = Boolean(
    sa.temperatureScore ||
      sa.textureScore ||
      sa.flavorScore ||
      sa.hardnessScore ||
      sa.decorationScore ||
      sa.overallScore ||
      sa.sensoryStatus,
  );
  const hasLab = Boolean(
    sa.brix !== undefined ||
      sa.ph !== undefined ||
      sa.overrunPercent !== undefined ||
      sa.shelfLifeDays !== undefined,
  );
  return hasText || hasScores || hasLab;
}

export interface DevelopmentCompleteness {
  score: number;
  maxScore: number;
  percent: number;
  level: 'completo' | 'parcial' | 'bajo';
  hasRecipe: boolean;
  hasSensory: boolean;
  hasDossierOrNotes: boolean;
  hasScheduleOrTasks: boolean;
  hasProdTrial: boolean;
  missingCore: string[];
  missingAll: string[];
}

export function getDevelopmentCompleteness(
  dev: DevelopmentProject,
  recipes: Recipe[],
): DevelopmentCompleteness {
  const hasRecipe = Boolean(
    (dev.recipeId && recipes.some((r) => r.id === dev.recipeId)) ||
      (dev.code && recipes.some((r) => r.trialCode === dev.code)),
  );

  const hasSensory = hasSensoryData(dev.sensoryAnalysis);

  const hasDossierOrNotes = Boolean(
    (dev.notes || '').trim() ||
      (dev.dossierReason || '').trim() ||
      (dev.dossierProblem || '').trim() ||
      (dev.dossierSolution || '').trim() ||
      (dev.dossierConclusion || '').trim(),
  );

  const hasScheduleOrTasks = Boolean(
    dev.trialExecutionDate ||
      dev.testingDate ||
      (dev.estimatedTime || '').trim() ||
      (dev.tasks && dev.tasks.length > 0),
  );

  const hasProdTrial = Boolean(
    dev.prodTrialDate ||
      (dev.prodTrialEquipment || '').trim() ||
      (dev.prodTrialNotes || '').trim(),
  );

  const missingCore: string[] = [];
  if (!hasRecipe) missingCore.push('Receta vinculada');
  if (!hasSensory) missingCore.push('Análisis sensorial');
  if (!hasDossierOrNotes) missingCore.push('Notas o Dossier');
  if (!hasScheduleOrTasks) missingCore.push('Fechas o Tareas');

  const missingAll = [...missingCore];
  if (!hasProdTrial) missingAll.push('Prueba productiva');

  const score =
    (hasRecipe ? 1 : 0) +
    (hasSensory ? 1 : 0) +
    (hasDossierOrNotes ? 1 : 0) +
    (hasScheduleOrTasks ? 1 : 0) +
    (hasProdTrial ? 1 : 0);

  const maxScore = 5;
  const percent = Math.round((score / maxScore) * 100);
  const level: 'completo' | 'parcial' | 'bajo' =
    score >= 4 ? 'completo' : score >= 2 ? 'parcial' : 'bajo';

  return {
    score,
    maxScore,
    percent,
    level,
    hasRecipe,
    hasSensory,
    hasDossierOrNotes,
    hasScheduleOrTasks,
    hasProdTrial,
    missingCore,
    missingAll,
  };
}
