/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  GitMerge,
  FlaskConical,
  Database,
  BarChart3,
  Calendar,
  FileText,
  Printer,
  CheckCircle2,
  ArrowRight,
  Sliders,
  Fingerprint,
  Sparkles,
  Link2,
  HelpCircle,
} from 'lucide-react';

interface GuideSection {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge: string;
  steps: { title: string; detail: string; tip?: string }[];
  checklist?: string[];
}

const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'flujo_principal',
    title: '1. Flujo Maestro de I+D (Paso a Paso)',
    subtitle: 'El recorrido recomendado desde que nace una idea hasta la receta oficial en planta.',
    icon: GitMerge,
    badge: 'Proceso Core',
    steps: [
      {
        title: 'Paso 1 · Alta en Tabla de Desarrollo',
        detail:
          'Creá el proyecto desde "Nuevo Desarrollo". El sistema asigna un código correlativo por sector (ej. DE-GI-HEL-001A) y lo deja en estado Pendiente. Si tenés links de referencia o fichas de inspiración, cargalos en Referencias.',
        tip: 'Usá "Nuevo Desarrollo" siempre como punto de partida para mantener trazabilidad en los reportes.',
      },
      {
        title: 'Paso 2 · Formulación de Prueba (Versión A)',
        detail:
          'Desde la fila del desarrollo hacé clic en el ícono de matraz ("Ir a Formulación") o en "Armar Receta". Se abre una Fórmula de Ensayo vinculada automáticamente al código DE-GI-...A.',
        tip: 'Mientras ajustás gramos en la matriz, mirá en vivo el Balance Técnico (Sólidos, Grasa, Azúcares, PAC, POD) y el Costo $/kg.',
      },
      {
        title: 'Paso 3 · Testeo Sensorial y Métricas de Planta',
        detail:
          'Al probar el lote en laboratorio o planta, hacé clic en "OK" (Resolver Prueba) sobre la fila o editá el "Informe de Seguimiento". Cargá puntajes 1–5 por atributo, veredicto (Aprobado / Ajustar / Rechazado) y valores objetivos (°Brix, pH, % Overrun, Vida útil).',
      },
      {
        title: 'Paso 4 · Decidir: Nueva Prueba (B, C...), Finalizar Sin Formular o Finalizar y Formular',
        detail:
          'Si necesita mejoras, elegí "Nueva Prueba" e indicá el Motivo Tipificado de Iteración (ej. Textura/PAC-POD, Sabor, Costo). El sistema clona tareas marcadas y receta para que ajustes directo sobre B. Si el desarrollo no lleva receta (ej. ensayo de proceso/empaque), usá "Finalizar (Sin Formular)". Si quedó aprobado, usá "Finalizar y Formular" para pasarlo a Receta Técnica.',
      },
      {
        title: 'Paso 5 · Receta Técnica, Etiquetado e Informe PDF',
        detail:
          'En Formulación Técnica completá la etapa de Información Nutricional para validar sellos Ley 27.642 y copiar el rótulo lineal CAA. Desde la Tabla de Desarrollo generá el Informe PDF oficial con todas las pruebas A/B/C y sus conclusiones.',
      },
    ],
    checklist: [
      'Un código = un producto con versiones consecutivas A, B, C...',
      'Toda receta de prueba nace vinculada a un desarrollo.',
      'El Comparador A vs B vs C muestra diferencias exactas en % de ingredientes, PAC/POD, costo y sensorial.',
    ],
  },
  {
    id: 'tabla_desarrollo',
    title: '2. Tabla de Desarrollo, Referencias y Salud de Ficha',
    subtitle: 'Gestión operativa, tareas con dependencias, comparador y dossier PDF.',
    icon: FileText,
    badge: 'Gestión',
    steps: [
      {
        title: 'Indicador "Salud de Ficha" (0 a 5)',
        detail:
          'Cada desarrollo muestra su nivel de completitud según 5 pilares: (1) Receta vinculada, (2) Análisis sensorial, (3) Notas o Dossier, (4) Fechas/Tareas y (5) Prueba productiva. Al cambiar un estado a "Finalizado" desde la tabla, si faltan datos clave el sistema te avisa para que decidas si completarlos o cerrar igual.',
      },
      {
        title: 'Referencias con Link y Título Corto',
        detail:
          'Cada fila tiene el botón de enlace (Referencias) y una sección dentro del detalle expandido. Guardá enlaces a carpetas de Drive, fichas técnicas de proveedores o benchmark con un título breve.',
      },
      {
        title: 'Tareas, Dependencias y Modo Reunión',
        detail:
          'Dentro del detalle expandido cargá pendientes asignados por área (Compras, Producción, PCP, etc.) y definí si una tarea depende de otra. Al generar una versión B o C, las tareas ya tildadas se conservan marcadas.',
      },
      {
        title: 'Comparar Pruebas (A vs B vs C)',
        detail:
          'Cuando un producto tiene 2 o más versiones en "Historial y Seguimiento de Pruebas", usá el botón "Comparar Pruebas" para ver lado a lado motivos de iteración, puntajes 1–5, costo/kg, PAC/POD y variación exacta (%) ingrediente por ingrediente.',
      },
      {
        title: 'Informe Técnico en PDF',
        detail:
          'El botón "PDF" abre el armador de Dossier donde completás solicitante, motivo, problema, solución y conclusión. Esos textos quedan guardados en el desarrollo y generan un PDF estandarizado con todas las pruebas realizadas.',
      },
    ],
  },
  {
    id: 'formulacion_balance',
    title: '3. Formulación, Balance Heladero/Pastelero y Costeo',
    subtitle: 'Cálculo nutricional CAA, Octógonos Ley 27.642, PAC/POD, Sólidos y $/kg en vivo.',
    icon: Sliders,
    badge: 'Técnico',
    steps: [
      {
        title: 'Costeo Automático ($/kg y $/porción)',
        detail:
          'Cargando el "Costo por kg" de cada materia prima en Almacén I+D, toda fórmula calcula automáticamente el costo total del batch, costo/kg final (ajustado por Rendimiento Final / mermas) y costo por porción. Si usás sub-recetas (bases, variegatos), el sistema suma sus costos recursivamente.',
        tip: 'El panel indica qué porcentaje de ingredientes tienen costo cargado (Cobertura de Costeo) para evitar subestimar un producto.',
      },
      {
        title: 'Balance Técnico en Tiempo Real',
        detail:
          'La tarjeta "Balance Técnico y Costeo" calcula % Sólidos Totales, % Agua, % Materia Grasa, % Azúcares Totales, % SNG (Sólidos No Grasos lácteos estimados), PAC (Poder Anticongelante) y POD (Poder Edulcorante). Para helados/paletas muestra además las bandas de referencia recomendadas.',
      },
      {
        title: 'Importación Rápida (IA / Excel) y Escalado',
        detail:
          'Podés cargar recetas manualmente, importar una foto/planilla con IA o ajustar proporcionalmente toda la matriz a base 100g o 1.000g con un clic.',
      },
      {
        title: 'Rótulo Lineal CAA y Ley 27.642',
        detail:
          'Al pasar la receta a "Información Nutricional" (o desde el panel lateral), visualizás los octógonos de advertencia en vivo, la lista decreciente de ingredientes, declaración de alérgenos y botones de copiado rápido para Packaging.',
      },
    ],
  },
  {
    id: 'almacen_insumos',
    title: '4. Almacén I+D y Carga de Materias Primas',
    subtitle: 'Cómo mantener una base limpia de insumos, fichas técnicas, costos y factores PAC/POD.',
    icon: Database,
    badge: 'Insumos',
    steps: [
      {
        title: 'Datos Nutricionales + Grupo Funcional',
        detail:
          'Asigná siempre el Grupo Funcional (Lácteos, Azúcares, Aceites, Chocolates, Frutas, etc.). Esto mejora las estimaciones automáticas de SNG, azúcares añadidos y balance técnico.',
      },
      {
        title: 'Costo ($/kg) y Overrides Técnicos Opcionales',
        detail:
          'En la ventana de edición de cada insumo tenés la sección "Costeo y Balance Técnico": cargá Costo ($/kg), y opcionalmente % Sólidos, Factor PAC y Factor POD si querés reemplazar la estimación automática con el dato exacto de la ficha técnica del proveedor.',
      },
      {
        title: 'Evitar Duplicados (Auto-Limpiar / Unificar)',
        detail:
          'Antes de crear un insumo nuevo, buscalo en el catálogo. Si encontrás duplicados, usá "Unificar" para fusionarlos y re-vincular automáticamente todas las recetas existentes sin romper nada.',
      },
    ],
  },
  {
    id: 'agenda_calendario_reportes',
    title: '5. Agenda Diaria, Calendario y Reporte Estratégico I+D',
    subtitle: 'Control de tiempos, desvíos, tasa de acierto a la primera (FPY) y salud de carga.',
    icon: BarChart3,
    badge: 'KPIs & Rutina',
    steps: [
      {
        title: 'Rutina Diaria recomendada (Panel + Agenda)',
        detail:
          'Arrancá el día en "Panel General" o "Agenda" para revisar tareas vencidas, pruebas programadas y registrar demoras/cortes operativos (espera de insumo, equipo ocupado, urgencia de producción).',
      },
      {
        title: 'Calendario I+D',
        detail:
          'Visualizá vencimientos de tareas, fechas de realización/testeo de pruebas y eventos o reuniones de equipo en un mismo calendario mensual.',
      },
      {
        title: 'Reporte I+D · Pestaña "Asertividad y Salud de Carga"',
        detail:
          'Además de Eficiencia, Tendencias, Atípicos y Reprogramaciones, la pestaña Asertividad mide: (1) First-Pass Yield (% de desarrollos cerrados en Prueba A), (2) Ranking de Motivos de Iteración (por qué hacemos versiones B/C) y (3) Porcentaje de completitud real por campo para detectar fichas incompletas.',
      },
    ],
  },
];

const GLOSSARY_ITEMS = [
  {
    term: 'PAC (Poder Anticongelante)',
    desc: 'Capacidad de los azúcares, sales y alcoholes de bajar el punto de congelación respecto a la sacarosa (1,0). Dextrosa ≈ 1,9; Glucosa DE42 ≈ 0,8. En helados artesanales suele buscarse entre 24 y 30.',
  },
  {
    term: 'POD (Poder Edulcorante)',
    desc: 'Dulzor relativo respecto a la sacarosa (1,0). Dextrosa ≈ 0,7; Fructosa ≈ 1,7; Azúcar invertido ≈ 1,3. Banda típica en heladería: 16 a 22.',
  },
  {
    term: 'SNG (Sólidos No Grasos Lácteos)',
    desc: 'Proteínas lácteas, lactosa y minerales de leches y cremas (sin contar grasa ni agua). Aportan cuerpo y retención de agua; en helados conviene mantener entre 8% y 12% para evitar arenosidad por lactosa.',
  },
  {
    term: 'First-Pass Yield (Éxito en Prueba A)',
    desc: 'Porcentaje de desarrollos finalizados que lograron aprobación sin requerir versiones B, C o posteriores.',
  },
  {
    term: 'Salud de Ficha (0–5)',
    desc: 'Índice de integridad documental del proyecto: Receta + Sensorial + Notas/Dossier + Fechas/Tareas + Prueba Productiva.',
  },
  {
    term: 'Rendimiento Final vs Masa Bruta',
    desc: 'Masa Bruta es la suma de gramos ingresados; Rendimiento Final descuenta evaporación/mermas de cocción o contempla expansión, y es la base real para calcular nutrición por 100g y costo/kg.',
  },
];

export const SystemGuideView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string>('all');

  const filteredSections = useMemo(() => {
    const q = search.toLowerCase().trim();
    return GUIDE_SECTIONS.filter((sec) => {
      if (activeSectionId !== 'all' && sec.id !== activeSectionId) return false;
      if (!q) return true;
      const hay = [
        sec.title,
        sec.subtitle,
        ...sec.steps.flatMap((s) => [s.title, s.detail, s.tip || '']),
        ...(sec.checklist || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [search, activeSectionId]);

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-6 sm:p-8 lg:p-10 space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-8">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-[var(--accent)] text-[10px] font-black uppercase tracking-[0.25em]">
            <HelpCircle size={14} />
            <span>Manual Operativo Estándar · Gianduia Lab</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-light italic font-serif text-white">
            Instructivo de Uso del Sistema I+D
          </h1>
          <p className="text-sm text-white/55 leading-relaxed">
            Guía práctica de trabajo diario, criterios de carga, balance técnico de
            fórmulas (PAC/POD/Costeo) e indicadores de desempeño para el equipo de
            Investigación y Desarrollo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar tema (ej. PAC, PDF, B/C)..."
              className="bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder:text-white/30 outline-none focus:border-[var(--accent)] w-64"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 bg-white/5 hover:bg-[var(--accent)] border border-white/10 hover:border-[var(--accent)] rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <Printer size={14} />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>
      </div>

      {/* Quick Flow Strip */}
      <div className="bg-[var(--surface)] border border-white/10 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/50 flex items-center gap-2">
            <Sparkles size={14} className="text-[var(--accent)]" />
            Mapa Rápido del Flujo Único (De la Idea a Planta)
          </h2>
          <span className="text-[11px] text-white/40 font-mono">
            5 etapas conectadas sin duplicar carga
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            {
              step: '01',
              title: 'Tabla Desarrollo',
              desc: 'Alta del proyecto, código, prioridad, tareas y referencias.',
              icon: GitMerge,
            },
            {
              step: '02',
              title: 'Formular Prueba A',
              desc: 'Matriz en g, balance Sólidos/PAC/POD y costo $/kg en vivo.',
              icon: FlaskConical,
            },
            {
              step: '03',
              title: 'Evaluar Sensorial',
              desc: 'Escala 1–5, °Brix/pH/Overrun y observaciones de prueba.',
              icon: Fingerprint,
            },
            {
              step: '04',
              title: 'Iterar o Cerrar',
              desc: 'Nueva Prueba B/C con motivo tipificado, o Finalizar (con/sin receta).',
              icon: Link2,
            },
            {
              step: '05',
              title: 'Técnica + PDF + KPI',
              desc: 'Rótulo CAA, Ley 27.642, Dossier PDF y Reporte de Asertividad.',
              icon: BarChart3,
            },
          ].map((item, idx) => (
            <div
              key={item.step}
              className="relative p-4 rounded-2xl bg-black/30 border border-white/5 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[var(--accent)]">
                  ETAPA {item.step}
                </span>
                <item.icon size={15} className="text-white/40" />
              </div>
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="text-[11px] text-white/50 leading-relaxed">{item.desc}</p>
              {idx < 4 && (
                <ArrowRight
                  size={14}
                  className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-white/25 z-10"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveSectionId('all')}
          className={`px-3.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-all ${
            activeSectionId === 'all'
              ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
              : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
          }`}
        >
          Ver Todo
        </button>
        {GUIDE_SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveSectionId(s.id)}
            className={`px-3.5 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-all ${
              activeSectionId === s.id
                ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
            }`}
          >
            {s.title.split('.')[0]}. {s.badge}
          </button>
        ))}
      </div>

      {/* Detailed Sections */}
      <div className="space-y-6">
        {filteredSections.length === 0 ? (
          <div className="p-12 text-center bg-[var(--surface)] border border-white/5 rounded-3xl text-sm text-white/40">
            No se encontraron secciones del instructivo que coincidan con "{search}".
          </div>
        ) : (
          filteredSections.map((sec) => (
            <section
              key={sec.id}
              className="bg-[var(--surface)] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--accent)]/15 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)] shrink-0">
                    <sec.icon size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">{sec.title}</h2>
                    <p className="text-xs text-white/50 mt-1">{sec.subtitle}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/60 self-start sm:self-center">
                  {sec.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sec.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-black/30 border border-white/5 space-y-2.5"
                  >
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-[var(--accent)]/20 text-[var(--accent)] font-mono text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{step.title}</span>
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed">
                      {step.detail}
                    </p>
                    {step.tip && (
                      <div className="pt-2 border-t border-white/5 text-[11px] text-amber-300/90 italic">
                        Tip I+D: {step.tip}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {sec.checklist && sec.checklist.length > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex flex-wrap gap-x-6 gap-y-2">
                  {sec.checklist.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-xs text-emerald-300"
                    >
                      <CheckCircle2 size={14} className="shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))
        )}
      </div>

      {/* Technical Glossary & Recommended Operating Cadence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[var(--surface)] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-[var(--accent)] text-xs font-bold uppercase tracking-widest">
            <BookOpen size={15} />
            <span>Glosario Técnico de Formulación e Indicadores</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GLOSSARY_ITEMS.map((g) => (
              <div
                key={g.term}
                className="p-4 rounded-2xl bg-black/25 border border-white/5 space-y-1.5"
              >
                <h4 className="text-xs font-bold text-white">{g.term}</h4>
                <p className="text-[11px] text-white/60 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[var(--surface)] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Calendar size={15} />
            <span>Cadencia Operativa Recomendada</span>
          </div>
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-black/25 border border-white/5 space-y-1">
              <p className="font-bold text-white uppercase text-[10px] tracking-wider text-emerald-400">
                Diario (10 min)
              </p>
              <p className="text-white/65 leading-relaxed">
                Revisar <strong>Agenda</strong> y <strong>Panel General</strong>,
                actualizar estado de pruebas del día y cargar análisis sensorial
                inmediatamente después de cada degustación.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-black/25 border border-white/5 space-y-1">
              <p className="font-bold text-white uppercase text-[10px] tracking-wider text-amber-400">
                Semanal (Reunión I+D)
              </p>
              <p className="text-white/65 leading-relaxed">
                Usar el filtro <strong>No Vistos / Reunión</strong> en Tabla de
                Desarrollo, revisar fichas con Salud baja y comparar pruebas A vs B vs C.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-black/25 border border-white/5 space-y-1">
              <p className="font-bold text-white uppercase text-[10px] tracking-wider text-sky-400">
                Mensual (Dirección / Costos)
              </p>
              <p className="text-white/65 leading-relaxed">
                Actualizar precios $/kg en <strong>Almacén I+D</strong> y analizar en{' '}
                <strong>Reporte I+D → Asertividad</strong> el First-Pass Yield y los
                principales motivos de retrabajo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
