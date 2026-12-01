/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  X,
  GitCompare,
  FlaskConical,
  Fingerprint,
  Sliders,
  DollarSign,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { DevelopmentProject, Ingredient, Recipe } from '../types';
import {
  getIterationReasonOption,
  getSensoryDimensionAverage,
} from '../utils/developmentHealth';
import {
  calculateFormulationTech,
  FormulationTechAnalysis,
} from '../services/formulationTechService';

interface TrialComparisonModalProps {
  siblings: DevelopmentProject[];
  recipes: Recipe[];
  ingredients: Ingredient[];
  onClose: () => void;
  onOpenRecipe?: (recipeId: string) => void;
}

interface TrialSnapshot {
  dev: DevelopmentProject;
  letter: string;
  recipe: Recipe | null;
  tech: FormulationTechAnalysis | null;
  sensoryAvg: number | null;
}

export const TrialComparisonModal: React.FC<TrialComparisonModalProps> = ({
  siblings,
  recipes,
  ingredients,
  onClose,
  onOpenRecipe,
}) => {
  const ordered = useMemo(
    () =>
      [...siblings].sort((a, b) =>
        (a.trialLetter || 'A').localeCompare(b.trialLetter || 'A'),
      ),
    [siblings],
  );

  const [baseId, setBaseId] = useState<string>(ordered[0]?.id || '');
  const [targetId, setTargetId] = useState<string>(
    ordered[ordered.length - 1]?.id || '',
  );

  const snapshots: TrialSnapshot[] = useMemo(() => {
    return ordered.map((dev, idx) => {
      const recipe =
        recipes.find((r) => r.id === dev.recipeId) ||
        recipes.find((r) => r.trialCode && r.trialCode === dev.code) ||
        null;
      const tech = recipe
        ? calculateFormulationTech(recipe, ingredients, recipes)
        : null;
      return {
        dev,
        letter: dev.trialLetter || String.fromCharCode(65 + idx),
        recipe,
        tech,
        sensoryAvg: getSensoryDimensionAverage(dev.sensoryAnalysis),
      };
    });
  }, [ordered, recipes, ingredients]);

  const baseSnap = snapshots.find((s) => s.dev.id === baseId) || snapshots[0];
  const targetSnap =
    snapshots.find((s) => s.dev.id === targetId) ||
    snapshots[snapshots.length - 1];

  // Unified ingredient matrix across all trials that have recipes
  const unifiedIngredients = useMemo(() => {
    const map = new Map<
      string,
      {
        key: string;
        name: string;
        isSubRecipe: boolean;
        perTrial: Record<string, { grams: number; pct: number }>;
      }
    >();

    snapshots.forEach((snap) => {
      if (!snap.tech) return;
      snap.tech.lines.forEach((line) => {
        const key = `${line.isSubRecipe ? 'rec' : 'ing'}:${line.name.toLowerCase().trim()}`;
        if (!map.has(key)) {
          map.set(key, {
            key,
            name: line.name,
            isSubRecipe: line.isSubRecipe,
            perTrial: {},
          });
        }
        const entry = map.get(key)!;
        const prev = entry.perTrial[snap.dev.id];
        entry.perTrial[snap.dev.id] = {
          grams: (prev?.grams || 0) + line.amount,
          pct: (prev?.pct || 0) + line.percentByWeight,
        };
      });
    });

    return Array.from(map.values()).sort((a, b) => {
      const aMax = Math.max(
        ...Object.values(a.perTrial).map((v) => v.pct),
        0,
      );
      const bMax = Math.max(
        ...Object.values(b.perTrial).map((v) => v.pct),
        0,
      );
      return bMax - aMax;
    });
  }, [snapshots]);

  const formatDelta = (curr?: number | null, prev?: number | null, unit = '', decimals = 1) => {
    if (curr === undefined || curr === null || prev === undefined || prev === null) {
      return null;
    }
    const diff = curr - prev;
    if (Math.abs(diff) < 0.01) return '0';
    const sign = diff > 0 ? '+' : '';
    return `${sign}${diff.toFixed(decimals)}${unit}`;
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-[110] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        className="bg-[var(--surface)] border border-white/10 w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0 bg-white/[0.02]">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[var(--accent)] text-[10px] font-black uppercase tracking-[0.25em]">
              <GitCompare size={14} />
              <span>Comparador Evolutivo de Pruebas</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-light italic font-serif text-white truncate mt-1">
              {ordered[0]?.productName || 'Comparación de Versiones'}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {snapshots.length >= 2 && (
              <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-[11px]">
                <span className="text-white/40 font-bold uppercase text-[9px] tracking-wider">
                  Delta:
                </span>
                <select
                  value={baseId}
                  onChange={(e) => setBaseId(e.target.value)}
                  className="bg-transparent text-white font-mono font-bold outline-none cursor-pointer"
                >
                  {snapshots.map((s) => (
                    <option key={s.dev.id} value={s.dev.id} className="bg-[#0a0a0a]">
                      Prueba {s.letter}
                    </option>
                  ))}
                </select>
                <ArrowRight size={12} className="text-[var(--accent)]" />
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="bg-transparent text-[var(--accent)] font-mono font-bold outline-none cursor-pointer"
                >
                  {snapshots.map((s) => (
                    <option key={s.dev.id} value={s.dev.id} className="bg-[#0a0a0a]">
                      Prueba {s.letter}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 space-y-8">
          {/* 1. Version Overview Cards */}
          <section className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
              <FlaskConical size={13} className="text-[var(--accent)]" />
              Versiones, Motivos de Iteración y Veredicto Sensorial
            </h4>
            <div className="overflow-x-auto custom-scrollbar">
              <div
                className="grid gap-4 min-w-[640px]"
                style={{
                  gridTemplateColumns: `repeat(${Math.max(snapshots.length, 1)}, minmax(220px, 1fr))`,
                }}
              >
                {snapshots.map((snap) => {
                  const reasonOpt = getIterationReasonOption(snap.dev.iterationReason);
                  const sa = snap.dev.sensoryAnalysis;
                  return (
                    <div
                      key={snap.dev.id}
                      className={`p-4 rounded-2xl border space-y-3 ${
                        snap.dev.id === targetSnap?.dev.id
                          ? 'bg-[var(--accent)]/5 border-[var(--accent)]/35'
                          : 'bg-black/25 border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase tracking-widest text-[var(--accent)]">
                          Prueba {snap.letter}
                        </span>
                        <span className="text-[10px] font-mono text-white/40">
                          {new Date(snap.dev.createdAt).toLocaleDateString('es-AR')}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono text-white/70">
                        {snap.dev.code}
                      </div>

                      {reasonOpt && (
                        <div
                          className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold ${reasonOpt.badgeClass}`}
                        >
                          Motivo: {reasonOpt.shortLabel}
                          {snap.dev.iterationReasonNote && (
                            <p className="font-normal opacity-80 mt-0.5 text-[10px] leading-snug">
                              {snap.dev.iterationReasonNote}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="pt-2 border-t border-white/5 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-white/40 text-[10px] uppercase font-bold">
                            Sensorial (1–5)
                          </span>
                          <span className="font-mono font-bold text-white tabular-nums">
                            {snap.sensoryAvg !== null
                              ? `${snap.sensoryAvg.toFixed(1)} / 5`
                              : 'Sin puntaje'}
                          </span>
                        </div>
                        {sa?.sensoryStatus && (
                          <div className="flex items-center justify-between">
                            <span className="text-white/40 text-[10px] uppercase font-bold">
                              Veredicto
                            </span>
                            <span
                              className={`text-[10px] font-bold uppercase ${
                                sa.sensoryStatus === 'aprobado'
                                  ? 'text-emerald-400'
                                  : sa.sensoryStatus === 'ajustar'
                                    ? 'text-amber-400'
                                    : 'text-rose-400'
                              }`}
                            >
                              {sa.sensoryStatus}
                            </span>
                          </div>
                        )}
                        {(sa?.brix !== undefined ||
                          sa?.ph !== undefined ||
                          sa?.overrunPercent !== undefined ||
                          sa?.shelfLifeDays !== undefined) && (
                          <div className="grid grid-cols-2 gap-1.5 pt-1 text-[10px] font-mono text-white/70">
                            {sa.brix !== undefined && <span>°Brix: {sa.brix}</span>}
                            {sa.ph !== undefined && <span>pH: {sa.ph}</span>}
                            {sa.overrunPercent !== undefined && (
                              <span>Overrun: {sa.overrunPercent}%</span>
                            )}
                            {sa.shelfLifeDays !== undefined && (
                              <span>Vida útil: {sa.shelfLifeDays}d</span>
                            )}
                          </div>
                        )}
                      </div>

                      {snap.recipe && onOpenRecipe && (
                        <button
                          type="button"
                          onClick={() => {
                            onOpenRecipe(snap.recipe!.id);
                            onClose();
                          }}
                          className="w-full py-1.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white/70 hover:text-white transition-all"
                        >
                          Abrir Fórmula ({snap.recipe.ingredients.length} ins.)
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 2. Technical Balance, Costing & Sensory Matrix */}
          <section className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
              <Sliders size={13} className="text-amber-400" />
              Balance Técnico, Costos y Parámetros Sensoriales
            </h4>
            <div className="bg-black/25 border border-white/10 rounded-2xl overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-white/50">
                      Parámetro
                    </th>
                    {snapshots.map((s) => (
                      <th
                        key={s.dev.id}
                        className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-white text-right font-mono whitespace-nowrap"
                      >
                        Prueba {s.letter}
                      </th>
                    ))}
                    {snapshots.length >= 2 && (
                      <th className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-[var(--accent)] text-right font-mono whitespace-nowrap">
                        Δ ({baseSnap?.letter} → {targetSnap?.letter})
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                  {[
                    {
                      label: 'Costo / kg',
                      getVal: (s: TrialSnapshot) =>
                        s.tech && s.tech.costedIngredientsCount > 0
                          ? s.tech.costPerKg
                          : null,
                      fmt: (v: number) => `$${v.toFixed(0)}`,
                      unit: '$',
                      dec: 0,
                    },
                    {
                      label: 'Costo / porción',
                      getVal: (s: TrialSnapshot) =>
                        s.tech && s.tech.costedIngredientsCount > 0
                          ? s.tech.costPerServing
                          : null,
                      fmt: (v: number) => `$${v.toFixed(1)}`,
                      unit: '$',
                      dec: 1,
                    },
                    {
                      label: 'Sólidos Totales (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.solidsPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(1)}%`,
                      unit: '%',
                      dec: 1,
                    },
                    {
                      label: 'Materia Grasa (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.fatPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(1)}%`,
                      unit: '%',
                      dec: 1,
                    },
                    {
                      label: 'Azúcares Totales (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.sugarsPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(1)}%`,
                      unit: '%',
                      dec: 1,
                    },
                    {
                      label: 'SNGL (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.snglPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(1)}%`,
                      unit: '%',
                      dec: 1,
                    },
                    {
                      label: 'Proteínas (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.proteinPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(1)}%`,
                      unit: '%',
                      dec: 1,
                    },
                    {
                      label: 'Lactosa (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.lactosePercent ?? null,
                      fmt: (v: number) => `${v.toFixed(2)}%`,
                      unit: '%',
                      dec: 2,
                    },
                    {
                      label: 'Lactosa s/ Agua (%)',
                      getVal: (s: TrialSnapshot) =>
                        s.tech?.lactoseOverWaterPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(2)}%`,
                      unit: '%',
                      dec: 2,
                    },
                    {
                      label: 'Otros Sólidos (%)',
                      getVal: (s: TrialSnapshot) => s.tech?.otherSolidsPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(2)}%`,
                      unit: '%',
                      dec: 2,
                    },
                    {
                      label: 'P.A.C. (% mezcla)',
                      getVal: (s: TrialSnapshot) => s.tech?.pac ?? null,
                      fmt: (v: number) => v.toFixed(1),
                      unit: '',
                      dec: 1,
                    },
                    {
                      label: 'P.A.C. Assoluto (PAC/Agua)',
                      getVal: (s: TrialSnapshot) => s.tech?.pacAssoluto ?? null,
                      fmt: (v: number) => v.toFixed(1),
                      unit: '',
                      dec: 1,
                    },
                    {
                      label: 'PO.D. (% mezcla)',
                      getVal: (s: TrialSnapshot) => s.tech?.pod ?? null,
                      fmt: (v: number) => v.toFixed(1),
                      unit: '',
                      dec: 1,
                    },
                    {
                      label: 'Promedio Sensorial (1–5)',
                      getVal: (s: TrialSnapshot) => s.sensoryAvg,
                      fmt: (v: number) => `${v.toFixed(1)} / 5`,
                      unit: '',
                      dec: 1,
                    },
                    {
                      label: '°Brix',
                      getVal: (s: TrialSnapshot) => s.dev.sensoryAnalysis?.brix ?? null,
                      fmt: (v: number) => `${v.toFixed(1)}°`,
                      unit: '°',
                      dec: 1,
                    },
                    {
                      label: 'pH',
                      getVal: (s: TrialSnapshot) => s.dev.sensoryAnalysis?.ph ?? null,
                      fmt: (v: number) => v.toFixed(2),
                      unit: '',
                      dec: 2,
                    },
                    {
                      label: 'Overrun (%)',
                      getVal: (s: TrialSnapshot) =>
                        s.dev.sensoryAnalysis?.overrunPercent ?? null,
                      fmt: (v: number) => `${v.toFixed(0)}%`,
                      unit: '%',
                      dec: 0,
                    },
                  ].map((row) => {
                    const baseVal = baseSnap ? row.getVal(baseSnap) : null;
                    const targetVal = targetSnap ? row.getVal(targetSnap) : null;
                    const delta = formatDelta(targetVal, baseVal, row.unit, row.dec);
                    return (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-2.5 font-sans text-white/75 font-medium">
                          {row.label}
                        </td>
                        {snapshots.map((s) => {
                          const val = row.getVal(s);
                          return (
                            <td
                              key={s.dev.id}
                              className="px-4 py-2.5 text-right text-white/85"
                            >
                              {val !== null ? row.fmt(val) : <span className="text-white/20">--</span>}
                            </td>
                          );
                        })}
                        {snapshots.length >= 2 && (
                          <td className="px-4 py-2.5 text-right font-bold">
                            {delta !== null ? (
                              <span
                                className={
                                  delta === '0'
                                    ? 'text-white/30'
                                    : delta.startsWith('+')
                                      ? 'text-emerald-400'
                                      : 'text-amber-400'
                                }
                              >
                                {delta}
                              </span>
                            ) : (
                              <span className="text-white/20">--</span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Ingredient Matrix */}
          <section className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
              <DollarSign size={13} className="text-emerald-400" />
              Matriz Comparativa de Ingredientes (% en Fórmula y Gramos)
            </h4>
            {unifiedIngredients.length === 0 ? (
              <div className="p-6 rounded-2xl border border-dashed border-white/10 text-xs text-white/40 flex items-center gap-2">
                <AlertTriangle size={15} className="text-amber-400 shrink-0" />
                <span>
                  Ninguna de las pruebas tiene aún una receta vinculada con ingredientes cargados.
                </span>
              </div>
            ) : (
              <div className="bg-black/25 border border-white/10 rounded-2xl overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10">
                      <th className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-white/50">
                        Materia Prima / Sub-receta
                      </th>
                      {snapshots.map((s) => (
                        <th
                          key={s.dev.id}
                          className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-white text-right font-mono whitespace-nowrap"
                        >
                          Prueba {s.letter}
                        </th>
                      ))}
                      {snapshots.length >= 2 && (
                        <th className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-[var(--accent)] text-right font-mono whitespace-nowrap">
                          Δ % ({baseSnap?.letter} → {targetSnap?.letter})
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                    {unifiedIngredients.map((item) => {
                      const bPct = baseSnap
                        ? item.perTrial[baseSnap.dev.id]?.pct || 0
                        : 0;
                      const tPct = targetSnap
                        ? item.perTrial[targetSnap.dev.id]?.pct || 0
                        : 0;
                      const deltaPct = tPct - bPct;
                      const changed = Math.abs(deltaPct) >= 0.05;
                      return (
                        <tr
                          key={item.key}
                          className={`hover:bg-white/[0.02] ${
                            changed ? 'bg-amber-500/[0.03]' : ''
                          }`}
                        >
                          <td className="px-4 py-2.5 font-sans text-white/85 font-medium">
                            {item.name}
                            {item.isSubRecipe && (
                              <span className="ml-2 text-[9px] uppercase text-rose-400 font-bold">
                                [Sub]
                              </span>
                            )}
                          </td>
                          {snapshots.map((s) => {
                            const cell = item.perTrial[s.dev.id];
                            return (
                              <td key={s.dev.id} className="px-4 py-2.5 text-right">
                                {cell ? (
                                  <div className="flex flex-col items-end">
                                    <span className="text-white font-bold">
                                      {cell.pct.toFixed(1)}%
                                    </span>
                                    <span className="text-[10px] text-white/35">
                                      {cell.grams.toFixed(0)}g
                                    </span>
                                  </div>
                                ) : (
                                  <span className="text-white/20">—</span>
                                )}
                              </td>
                            );
                          })}
                          {snapshots.length >= 2 && (
                            <td className="px-4 py-2.5 text-right font-bold">
                              {!changed ? (
                                <span className="text-white/25 inline-flex items-center gap-1">
                                  <CheckCircle2 size={11} /> Igual
                                </span>
                              ) : (
                                <span
                                  className={
                                    deltaPct > 0 ? 'text-emerald-400' : 'text-rose-400'
                                  }
                                >
                                  {deltaPct > 0 ? '+' : ''}
                                  {deltaPct.toFixed(1)}%
                                </span>
                              )}
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* 4. Qualitative Sensory Notes Side by Side */}
          <section className="space-y-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
              <Fingerprint size={13} className="text-rose-400" />
              Desglose Sensorial y Notas Cualitativas
            </h4>
            <div className="bg-black/25 border border-white/10 rounded-2xl overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-white/50 w-40">
                      Atributo
                    </th>
                    {snapshots.map((s) => (
                      <th
                        key={s.dev.id}
                        className="px-4 py-3 text-[10px] uppercase font-bold tracking-wider text-white"
                      >
                        Prueba {s.letter}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { label: 'Temperatura', textKey: 'temperature', scoreKey: 'temperatureScore' },
                    { label: 'Textura', textKey: 'texture', scoreKey: 'textureScore' },
                    { label: 'Sabor', textKey: 'flavor', scoreKey: 'flavorScore' },
                    { label: 'Dureza', textKey: 'hardness', scoreKey: 'hardnessScore' },
                    { label: 'Decoración', textKey: 'decoration', scoreKey: 'decorationScore' },
                  ].map((attr) => (
                    <tr key={attr.label}>
                      <td className="px-4 py-2.5 text-white/60 font-semibold">
                        {attr.label}
                      </td>
                      {snapshots.map((s) => {
                        const sa = s.dev.sensoryAnalysis as any;
                        const text = sa?.[attr.textKey];
                        const score = sa?.[attr.scoreKey];
                        return (
                          <td key={s.dev.id} className="px-4 py-2.5 text-white/80 align-top">
                            <div className="space-y-1">
                              {score && (
                                <span className="inline-block font-mono text-[10px] font-bold text-amber-400">
                                  {score}/5
                                </span>
                              )}
                              <p className="text-xs leading-snug text-white/75">
                                {text || <span className="text-white/25">-</span>}
                              </p>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  <tr>
                    <td className="px-4 py-2.5 text-white/60 font-semibold">
                      Obs. Planta
                    </td>
                    {snapshots.map((s) => (
                      <td key={s.dev.id} className="px-4 py-2.5 text-xs text-white/70 align-top">
                        {s.dev.prodTrialNotes || (
                          <span className="text-white/25">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};
