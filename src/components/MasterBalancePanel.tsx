/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  Sliders,
  DollarSign,
  ChevronDown,
  ChevronUp,
  Check,
  AlertTriangle,
  Copy,
  Snowflake,
  Scale,
} from 'lucide-react';
import { IceCreamBalanceProfileId, Recipe } from '../types';
import {
  BALANCE_PROFILES,
  BalanceRange,
  FormulationTechAnalysis,
} from '../services/formulationTechService';

interface MasterBalancePanelProps {
  recipe: Recipe;
  tech: FormulationTechAnalysis;
  onUpdateRecipe: (updated: Recipe) => void;
}

type RangeStatus = 'ok' | 'low' | 'high' | 'neutral';

function evaluateRange(value: number, range: BalanceRange, strict: boolean): RangeStatus {
  if (!strict) return 'neutral';
  if (value < range.min - 0.05) return 'low';
  if (value > range.max + 0.05) return 'high';
  return 'ok';
}

export const MasterBalancePanel: React.FC<MasterBalancePanelProps> = ({
  recipe,
  tech,
  onUpdateRecipe,
}) => {
  const [showBreakdownTable, setShowBreakdownTable] = useState(false);
  const [copiedBalance, setCopiedBalance] = useState(false);

  const scaleBatchGrams = useMemo(() => {
    if (recipe.balanceScaleGrams && recipe.balanceScaleGrams > 0) {
      return recipe.balanceScaleGrams;
    }
    return tech.totalBatchWeight > 0 ? Math.round(tech.totalBatchWeight) : 1000;
  }, [recipe.balanceScaleGrams, tech.totalBatchWeight]);

  const scaleMultiplier =
    tech.totalBatchWeight > 0 ? scaleBatchGrams / tech.totalBatchWeight : 0;

  const { profileConfig } = tech;
  const strict = profileConfig.strictChecks;
  const targets = profileConfig.targets;

  const pacAssolutoStatus = evaluateRange(
    tech.pacAssoluto,
    targets.pacAssoluto,
    strict,
  );
  const lactoseWaterStatus = evaluateRange(
    tech.lactoseOverWaterPercent,
    targets.lactoseOverWaterPercent,
    strict,
  );

  const summaryRows = [
    {
      key: 'fat',
      label: 'Grasas',
      grams: tech.totalFatG,
      pct: tech.fatPercent,
      range: targets.fatPercent,
      unit: '%',
    },
    {
      key: 'sngl',
      label: 'SNGL',
      grams: tech.totalSnglG,
      pct: tech.snglPercent,
      range: targets.snglPercent,
      unit: '%',
    },
    {
      key: 'prot',
      label: 'Proteínas',
      grams: tech.totalProteinG,
      pct: tech.proteinPercent,
      range: targets.proteinPercent,
      unit: '%',
    },
    {
      key: 'lact',
      label: 'Lactosa',
      grams: tech.totalLactoseG,
      pct: tech.lactosePercent,
      range: targets.lactosePercent,
      unit: '%',
    },
    {
      key: 'sug',
      label: 'Azúcares (no lact.)',
      grams: tech.totalSugarsG,
      pct: tech.sugarsPercent,
      range: targets.sugarsPercent,
      unit: '%',
    },
    {
      key: 'other',
      label: 'Otros Sólidos',
      grams: tech.totalOtherSolidsG,
      pct: tech.otherSolidsPercent,
      range: null as BalanceRange | null,
      unit: '%',
    },
    {
      key: 'solids',
      label: 'Sólidos Totales',
      grams: tech.totalSolidsG,
      pct: tech.solidsPercent,
      range: targets.solidsPercent,
      unit: '%',
      highlight: true,
    },
    {
      key: 'water',
      label: 'Agua',
      grams: tech.totalWaterG,
      pct: tech.waterPercent,
      range: targets.waterPercent,
      unit: '%',
    },
    {
      key: 'pac',
      label: 'P.A.C.',
      grams: tech.totalPacPoints,
      pct: tech.pac,
      range: targets.pac,
      unit: '',
      highlight: true,
    },
    {
      key: 'pod',
      label: 'PO.D.',
      grams: tech.totalPodPoints,
      pct: tech.pod,
      range: targets.pod,
      unit: '',
      highlight: true,
    },
  ];

  const handleCopySummary = () => {
    const lines = [
      `BALANCE TÉCNICO MASTER — ${recipe.name}`,
      `Perfil: ${profileConfig.label} (${profileConfig.serviceTemp})`,
      `Lote base: ${tech.totalBatchWeight.toFixed(1)} g | Escala producción: ${scaleBatchGrams} g`,
      `--------------------------------------------------`,
      `Grasas: ${tech.fatPercent.toFixed(2)}% | SNGL: ${tech.snglPercent.toFixed(2)}% | Prot: ${tech.proteinPercent.toFixed(2)}%`,
      `Lactosa: ${tech.lactosePercent.toFixed(2)}% (s/ Agua: ${tech.lactoseOverWaterPercent.toFixed(2)}%) | Azúcares: ${tech.sugarsPercent.toFixed(2)}% | Otros: ${tech.otherSolidsPercent.toFixed(2)}%`,
      `Sólidos Totales: ${tech.solidsPercent.toFixed(1)}% | Agua: ${tech.waterPercent.toFixed(1)}%`,
      `P.A.C.: ${tech.pac.toFixed(1)} | P.A.C. Assoluto: ${tech.pacAssoluto.toFixed(1)} | PO.D.: ${tech.pod.toFixed(1)}`,
      tech.costPerKg > 0
        ? `Costo/kg: $${tech.costPerKg.toFixed(0)} | Costo Lote: $${tech.totalBatchCost.toFixed(0)} | Costo Porción (${recipe.servingSize}g): $${tech.costPerServing.toFixed(2)}`
        : `Costo/kg: Sin cargar`,
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedBalance(true);
    setTimeout(() => setCopiedBalance(false), 2000);
  };

  return (
    <div className="bg-black/35 p-5 rounded-2xl border border-white/10 space-y-4">
      {/* Header + Profile Selector */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sliders size={14} className="text-[var(--accent)]" />
            <h4 className="text-[10px] uppercase font-bold text-white/85 tracking-widest">
              Balance Técnico Master y Costeo
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/50 tabular-nums">
              Costos: {tech.costedIngredientsCount}/{tech.totalIngredientsCount} ({tech.costCoveragePercent}%)
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] font-bold uppercase tracking-wider text-white/70 hover:text-white flex items-center gap-1 transition-all whitespace-nowrap"
              title="Copiar resumen técnico de balance"
            >
              {copiedBalance ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
              <span>{copiedBalance ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
        </div>

        {/* Profile Selector Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {BALANCE_PROFILES.map((prof) => {
            const active = prof.id === tech.profileId;
            return (
              <button
                key={prof.id}
                type="button"
                onClick={() =>
                  onUpdateRecipe({
                    ...recipe,
                    balanceProfile: prof.id as IceCreamBalanceProfileId,
                  })
                }
                title={`${prof.label} (${prof.serviceTemp}): ${prof.description}`}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all whitespace-nowrap ${
                  active
                    ? prof.id === 'soft'
                      ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-sm'
                      : 'bg-[var(--accent)]/20 border-[var(--accent)] text-[var(--accent)] shadow-sm'
                    : 'bg-white/[0.03] border-white/10 text-white/45 hover:text-white/80 hover:border-white/20'
                }`}
              >
                {prof.shortLabel}
              </button>
            );
          })}
          <span className="ml-auto text-[10px] font-mono text-white/45 flex items-center gap-1">
            <Snowflake size={11} className="text-sky-400" />
            {profileConfig.serviceTemp}
          </span>
        </div>
      </div>

      {/* Costing Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <p className="text-[9px] uppercase font-bold text-white/40 flex items-center gap-1">
            <DollarSign size={10} className="text-emerald-400" />
            Costo / kg
          </p>
          <p className="text-base font-mono font-bold text-emerald-400 mt-0.5 tabular-nums">
            {tech.costPerKg > 0
              ? `$${tech.costPerKg.toLocaleString('es-AR', { maximumFractionDigits: 0 })}`
              : '--'}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <p className="text-[9px] uppercase font-bold text-white/40">
            Costo Lote ({tech.totalBatchWeight.toFixed(0)}g)
          </p>
          <p className="text-base font-mono font-bold text-white mt-0.5 tabular-nums">
            {tech.totalBatchCost > 0
              ? `$${tech.totalBatchCost.toLocaleString('es-AR', { maximumFractionDigits: 0 })}`
              : '--'}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <p className="text-[9px] uppercase font-bold text-white/40">
            Costo Porción ({recipe.servingSize}g)
          </p>
          <p className="text-base font-mono font-bold text-white/90 mt-0.5 tabular-nums">
            {tech.costPerServing > 0
              ? `$${tech.costPerServing.toLocaleString('es-AR', { maximumFractionDigits: 2 })}`
              : '--'}
          </p>
        </div>
      </div>

      {/* Highlight Master Excel Indices: P.A.C. Assoluto & Lactosa sobre Agua */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div
          className={`p-3.5 rounded-xl border space-y-1 ${
            pacAssolutoStatus === 'ok'
              ? 'bg-emerald-500/10 border-emerald-500/25'
              : pacAssolutoStatus === 'low' || pacAssolutoStatus === 'high'
                ? 'bg-amber-500/10 border-amber-500/25'
                : 'bg-white/[0.03] border-white/10'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] uppercase font-black tracking-wider text-white/60">
              P.A.C. Assoluto (PAC / Agua)
            </span>
            {strict && (
              <span
                className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                  pacAssolutoStatus === 'ok'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {pacAssolutoStatus === 'ok'
                  ? 'En rango'
                  : pacAssolutoStatus === 'low'
                    ? 'Más duro ↓'
                    : 'Más blando ↑'}
              </span>
            )}
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xl font-mono font-bold text-white tabular-nums">
              {tech.pacAssoluto.toFixed(1)}
            </span>
            {strict && (
              <span className="text-[10px] font-mono text-white/50 tabular-nums">
                Obj: {targets.pacAssoluto.min}–{targets.pacAssoluto.max}
              </span>
            )}
          </div>
        </div>

        <div
          className={`p-3.5 rounded-xl border space-y-1 ${
            lactoseWaterStatus === 'high'
              ? 'bg-rose-500/10 border-rose-500/30'
              : lactoseWaterStatus === 'ok'
                ? 'bg-emerald-500/10 border-emerald-500/25'
                : 'bg-white/[0.03] border-white/10'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] uppercase font-black tracking-wider text-white/60">
              Lactosa s/ Agua (Arenosidad)
            </span>
            {strict && (
              <span
                className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded flex items-center gap-1 ${
                  lactoseWaterStatus === 'high'
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {lactoseWaterStatus === 'high' ? (
                  <>
                    <AlertTriangle size={10} /> Riesgo &gt; {targets.lactoseOverWaterPercent.max}%
                  </>
                ) : (
                  'Seguro'
                )}
              </span>
            )}
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xl font-mono font-bold text-white tabular-nums">
              {tech.lactoseOverWaterPercent.toFixed(2)}%
            </span>
            {strict && (
              <span className="text-[10px] font-mono text-white/50 tabular-nums">
                Máx: {targets.lactoseOverWaterPercent.max.toFixed(1)}%
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Master Summary Matrix (Total g + % + Rango Ideal) */}
      <div className="rounded-xl border border-white/10 bg-black/25 overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-white/5 border-b border-white/10 text-[9px] uppercase font-bold text-white/45 tracking-wider">
              <th className="py-2 px-3">Parámetro</th>
              <th className="py-2 px-2 text-right font-mono">Total (g/pts)</th>
              <th className="py-2 px-2 text-right font-mono">% Mezcla</th>
              {strict && <th className="py-2 px-3 text-right">Objetivo ({profileConfig.shortLabel})</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono tabular-nums">
            {summaryRows.map((row) => {
              const status = row.range
                ? evaluateRange(row.pct, row.range, strict)
                : 'neutral';
              return (
                <tr
                  key={row.key}
                  className={row.highlight ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'}
                >
                  <td className="py-1.5 px-3 font-sans text-[11px] font-medium text-white/80">
                    {row.label}
                  </td>
                  <td className="py-1.5 px-2 text-right text-[11px] text-white/55">
                    {row.grams.toFixed(2)}
                  </td>
                  <td
                    className={`py-1.5 px-2 text-right text-[11px] font-bold ${
                      status === 'ok'
                        ? 'text-emerald-400'
                        : status === 'low' || status === 'high'
                          ? 'text-amber-300'
                          : 'text-white'
                    }`}
                  >
                    {row.pct.toFixed(2)}
                    {row.unit}
                  </td>
                  {strict && (
                    <td className="py-1.5 px-3 text-right text-[10px]">
                      {row.range ? (
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${
                            status === 'ok'
                              ? 'text-emerald-400 bg-emerald-500/10'
                              : 'text-amber-300 bg-amber-500/10'
                          }`}
                        >
                          {row.range.min}–{row.range.max}
                          {row.unit}
                          {status === 'low' && ' ↓'}
                          {status === 'high' && ' ↑'}
                        </span>
                      ) : (
                        <span className="text-white/25">—</span>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Expandable Ingredient-by-Ingredient Master Sheet + Production Scale CANTIDAD */}
      <div className="border-t border-white/10 pt-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowBreakdownTable((v) => !v)}
            className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] hover:underline flex items-center gap-1.5"
          >
            {showBreakdownTable ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            <span>
              {showBreakdownTable
                ? 'Ocultar Planilla Detallada por Ingrediente'
                : 'Ver Planilla Master por Ingrediente + Escalado (CANTIDAD)'}
            </span>
          </button>

          {showBreakdownTable && (
            <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-lg px-2.5 py-1">
              <Scale size={11} className="text-[var(--accent)]" />
              <span className="text-[9px] uppercase font-bold text-white/50">
                CANTIDAD (g):
              </span>
              <input
                type="number"
                min={1}
                step={50}
                value={scaleBatchGrams}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  onUpdateRecipe({
                    ...recipe,
                    balanceScaleGrams: !Number.isNaN(val) && val > 0 ? val : undefined,
                  });
                }}
                className="w-16 bg-transparent text-xs font-mono font-bold text-white text-right outline-none"
              />
              {[1000, 1800, 3000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() =>
                    onUpdateRecipe({ ...recipe, balanceScaleGrams: preset })
                  }
                  className={`px-1.5 py-0.5 rounded text-[9px] font-mono transition-all ${
                    Math.abs(scaleBatchGrams - preset) < 0.5
                      ? 'bg-[var(--accent)] text-white font-bold'
                      : 'bg-white/5 text-white/45 hover:text-white'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          )}
        </div>

        {showBreakdownTable && (
          <div className="bg-black/35 border border-white/10 rounded-xl overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse text-[10px] font-mono tabular-nums min-w-[780px]">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-[9px] uppercase text-white/50">
                  <th className="py-2 px-2.5 font-sans">Ingrediente</th>
                  <th className="py-2 px-1.5 text-right">Gramos</th>
                  <th className="py-2 px-1.5 text-right">%</th>
                  <th className="py-2 px-1.5 text-right">Grasas</th>
                  <th className="py-2 px-1.5 text-right">SNGL</th>
                  <th className="py-2 px-1.5 text-right">Prot.</th>
                  <th className="py-2 px-1.5 text-right">Lact.</th>
                  <th className="py-2 px-1.5 text-right">Azúc.</th>
                  <th className="py-2 px-1.5 text-right">Otros</th>
                  <th className="py-2 px-1.5 text-right">Sól.</th>
                  <th className="py-2 px-1.5 text-right">Agua</th>
                  <th className="py-2 px-1.5 text-right">PAC</th>
                  <th className="py-2 px-1.5 text-right">POD</th>
                  <th className="py-2 px-2 text-right text-[var(--accent)]">Cant.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {tech.lines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03]">
                    <td className="py-1.5 px-2.5 font-sans font-medium truncate max-w-[160px]" title={line.name}>
                      {line.isSubRecipe ? '↳ ' : ''}
                      {line.name}
                    </td>
                    <td className="py-1.5 px-1.5 text-right">{line.amount.toFixed(1)}</td>
                    <td className="py-1.5 px-1.5 text-right text-white/60">{line.percentByWeight.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.fatG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.snglG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.proteinG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.lactoseG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.sugarsG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.otherSolidsG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right font-bold">{line.solidsG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right text-sky-300/80">{line.waterG.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.pacPoints.toFixed(2)}</td>
                    <td className="py-1.5 px-1.5 text-right">{line.podPoints.toFixed(2)}</td>
                    <td className="py-1.5 px-2 text-right font-bold text-[var(--accent)]">
                      {(line.amount * scaleMultiplier).toFixed(1)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-white/10 font-bold text-white border-t border-white/20">
                  <td className="py-2 px-2.5 font-sans uppercase text-[9px]">TOTAL</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalBatchWeight.toFixed(1)}</td>
                  <td className="py-2 px-1.5 text-right">100.0</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalFatG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalSnglG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalProteinG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalLactoseG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalSugarsG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalOtherSolidsG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalSolidsG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right text-sky-300">{tech.totalWaterG.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalPacPoints.toFixed(2)}</td>
                  <td className="py-2 px-1.5 text-right">{tech.totalPodPoints.toFixed(2)}</td>
                  <td className="py-2 px-2 text-right text-[var(--accent)]">
                    {scaleBatchGrams.toFixed(1)}
                  </td>
                </tr>
                <tr className="bg-white/[0.04] text-emerald-300 font-bold">
                  <td className="py-1.5 px-2.5 font-sans text-[9px]">% MEZCLA</td>
                  <td className="py-1.5 px-1.5 text-right">100.0</td>
                  <td className="py-1.5 px-1.5 text-right">—</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.fatPercent.toFixed(2)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.snglPercent.toFixed(2)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.proteinPercent.toFixed(2)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.lactosePercent.toFixed(2)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.sugarsPercent.toFixed(2)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.otherSolidsPercent.toFixed(2)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.solidsPercent.toFixed(1)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.waterPercent.toFixed(1)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.pac.toFixed(1)}</td>
                  <td className="py-1.5 px-1.5 text-right">{tech.pod.toFixed(1)}</td>
                  <td className="py-1.5 px-2 text-right">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
