import type { CSSProperties } from "react";
import { CountUp } from "@/components/ui/count-up";
import type { CaseStudy } from "@/content/casos";
import { isMeasured } from "@/content/profile";

export type ImpactMotion = "lanes" | "batches" | "converge";

export interface ImpactCard {
  /** Proyecto al que pertenece la cifra: 1 tarjeta = 1 proyecto (v8.0). */
  c: CaseStudy;
  /** Antetítulo corto: cliente · producto. */
  org: string;
  motion: ImpactMotion;
}

/**
 * Impacto en producción (v8.1): una tarjeta por proyecto en vidrio corporativo, fuente y método
 * bajo la cifra y micro-animación antes/después en un contenedor `.glass-well`.
 * Sin JS propio: las animaciones son CSS y con movimiento reducido quedan en el estado final.
 */
export function ImpactCards({ items }: { items: readonly ImpactCard[] }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-3 lg:gap-6">
      {items.map(({ c, org, motion }) => {
        const m = c.result;
        const countable = /^\D*\d+\D*$/.test(m.value);
        const isDev = c.status === "desarrollo";
        return (
          <li
            key={c.slug}
            className="glass-panel glass-panel-hover flex flex-col rounded-lg p-5 sm:p-6"
          >
            <h3 className="text-small font-semibold text-accent-600">
              {org}
              {isDev && <span className="font-medium text-ink-500"> · En desarrollo (2027)</span>}
            </h3>
            <p
              className={`mt-5 font-mono text-metric font-semibold tabular-nums ${isMeasured(m) ? "text-success-700" : "text-accent-600"}`}
            >
              {m.before && (
                <span className="mb-1 block text-h3 font-medium text-ink-500">
                  <span className="sr-only">Antes: </span>
                  {m.before}
                  <span aria-hidden> →</span>
                  <span className="sr-only">; ahora: </span>
                </span>
              )}
              <span className="whitespace-nowrap">
                {countable ? <CountUp value={m.value} /> : m.value}
              </span>
            </p>
            <p className="mt-3 text-body text-ink-900">{m.label}</p>
            <p className="mt-3 font-mono text-label text-ink-500">
              <span className="sr-only">Fuente: </span>
              {m.context}
            </p>
            <div className="mt-auto pt-6">
              <div className="glass-well rounded-md p-4">
                {motion === "lanes" && <LanesMotion />}
                {motion === "batches" && <BatchesMotion />}
                {motion === "converge" && <ConvergeMotion />}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const mono = { className: "fill-ink-500 font-mono", fontSize: 11.5, fontWeight: 500 } as const;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/* ── Big Jack: pasos manuales con fricción (antes) vs. orden directa al KDS (−35 %) ─ */
function LanesMotion() {
  const L = 228;
  const fast = Math.round(L * 0.65); // 148
  return (
    <svg viewBox="0 0 280 124" className="block h-auto w-full" aria-hidden focusable="false">
      <text x={0} y={14} {...mono}>
        Antes · Chat → Copiar → Cocina
      </text>
      <rect x={0} y={32} width={L} height={4} rx={2} className="fill-border" />
      <rect
        x={0}
        y={32}
        width={L}
        height={4}
        rx={2}
        className="im-trail im-lane-slow fill-border-strong"
      />
      {[0.25, 0.5, 0.75].map((t) => (
        <rect
          key={t}
          x={L * t - 4}
          y={29}
          width={9}
          height={9}
          rx={2.5}
          className="fill-surface stroke-border-strong"
          strokeWidth={1.5}
        />
      ))}
      <circle
        cx={L}
        cy={34}
        r={5}
        className="im-dot im-lane-slow fill-ink-500"
        style={vars({ "--len": `${-L}px` })}
      />
      <text x={280} y={38} textAnchor="end" {...mono}>
        100 %
      </text>

      {/* Cota vertical del 35 % ahorrado */}
      <line
        x1={fast}
        y1={42}
        x2={fast}
        y2={100}
        className="stroke-emerald-500 opacity-45"
        strokeWidth={1.25}
        strokeDasharray="2 3"
      />

      <text x={0} y={66} className="fill-ink-700 font-mono" fontSize={11.5} fontWeight={500}>
        Después · Bot + Carta → Cocina
      </text>
      <rect x={0} y={84} width={L} height={4} rx={2} className="fill-border" />
      <rect
        x={0}
        y={84}
        width={fast}
        height={4}
        rx={2}
        className="im-trail im-lane-fast fill-emerald-500"
      />
      <line
        x1={fast + 6}
        y1={86}
        x2={L}
        y2={86}
        className="stroke-emerald-500 opacity-35"
        strokeWidth={1.5}
        strokeDasharray="3 3"
      />
      <circle
        cx={fast}
        cy={86}
        r={5.5}
        className="im-dot im-lane-fast fill-success-700"
        style={vars({ "--len": `${-fast}px` })}
      />
      <text x={fast} y={109} textAnchor="end" {...mono}>
        65 %
      </text>
      <text
        x={280}
        y={90}
        textAnchor="end"
        className="fill-success-700 font-mono"
        fontSize={12}
        fontWeight={600}
      >
        −35 %
      </text>
    </svg>
  );
}

/* ── Difusión: Outlook manual por tandas vs. compuerta de bajas + lotes en paralelo ─ */
function BatchesMotion() {
  const batches = Array.from({ length: 6 }, (_, i) => i);
  const xStart = 64;
  const W = 216;
  return (
    <svg viewBox="0 0 280 124" className="block h-auto w-full" aria-hidden focusable="false">
      <text x={0} y={13} {...mono}>
        Antes · Outlook manual (1 tanda)
      </text>
      <rect x={0} y={21} width={280} height={4} rx={2} className="fill-border" />
      <rect
        x={0}
        y={21}
        width={38}
        height={4}
        rx={2}
        className="im-trail im-batch-slow fill-border-strong"
      />

      <text x={0} y={46} className="fill-ink-700 font-mono" fontSize={11.5} fontWeight={500}>
        Piloto · Filtro bajas → lotes paralelos
      </text>

      {/* Compuerta de exclusión */}
      <rect
        x={0}
        y={56}
        width={50}
        height={48}
        rx={6}
        className="fill-surface stroke-accent-600"
        strokeWidth={1.5}
      />
      <text
        x={25}
        y={76}
        textAnchor="middle"
        className="fill-accent-600 font-mono"
        fontSize={10}
        fontWeight={600}
      >
        FILTRO
      </text>
      <text
        x={25}
        y={92}
        textAnchor="middle"
        className="fill-ink-700 font-mono"
        fontSize={10}
        fontWeight={500}
      >
        Bajas
      </text>

      {batches.map((i) => {
        const y = 58 + i * 8.5;
        return (
          <g key={i}>
            <path
              d={`M50 80 C57 80 57 ${y + 2} ${xStart} ${y + 2}`}
              className="fill-none stroke-border-strong"
              strokeWidth={1}
            />
            <rect x={xStart} y={y} width={W} height={4} rx={2} className="fill-border" />
            <rect
              x={xStart}
              y={y}
              width={W}
              height={4}
              rx={2}
              className="im-trail im-batch fill-emerald-500"
              style={vars({ "--i": i })}
            />
          </g>
        );
      })}

      <text
        x={280}
        y={120}
        textAnchor="end"
        className="fill-ink-700 font-mono"
        fontSize={11}
        fontWeight={500}
      >
        8 000 / 8 000 en piloto
      </text>
    </svg>
  );
}

/* ── Empleabilidad: 3 módulos dispersos convergen en un portal institucional único ── */
function ConvergeMotion() {
  const hubX = 186;
  const hubY = 28;
  const hubW = 88;
  const hubH = 68;
  const targetX = hubX;
  const targetY = hubY + hubH / 2; // 62
  const sources = [
    { y: 10, cy: 23, label: "Bolsa" },
    { y: 49, cy: 62, label: "CV IA" },
    { y: 88, cy: 101, label: "Feria" },
  ];
  return (
    <svg viewBox="0 0 280 124" className="block h-auto w-full" aria-hidden focusable="false">
      {sources.map((s, i) => (
        <g key={s.label}>
          <rect
            x={1}
            y={s.y}
            width={64}
            height={26}
            rx={5}
            className="fill-surface stroke-border-strong"
            strokeWidth={1.5}
          />
          <text
            x={33}
            y={s.y + 17}
            textAnchor="middle"
            className="fill-ink-700 font-mono"
            fontSize={11}
            fontWeight={500}
          >
            {s.label}
          </text>
          <path
            d={`M65 ${s.cy} C118 ${s.cy} 135 ${targetY} ${targetX - 4} ${targetY}`}
            className="fill-none stroke-border-strong"
            strokeWidth={1.5}
            strokeDasharray="3 4"
          />
          <circle
            cx={targetX}
            cy={targetY}
            r={4}
            className="im-merge fill-accent-600"
            style={vars({ "--dx": `${65 - targetX}px`, "--dy": `${s.cy - targetY}px`, "--i": i })}
          />
        </g>
      ))}

      <rect
        x={hubX}
        y={hubY}
        width={hubW}
        height={hubH}
        rx={10}
        className="im-hub-ring fill-none stroke-accent-600"
        strokeWidth={1.5}
      />
      <rect
        x={hubX}
        y={hubY}
        width={hubW}
        height={hubH}
        rx={10}
        className="fill-surface stroke-accent-600"
        strokeWidth={1.75}
      />
      <text
        x={hubX + hubW / 2}
        y={hubY + 30}
        textAnchor="middle"
        className="fill-accent-600 font-display"
        fontSize={22}
        fontWeight={700}
      >
        1
      </text>
      <text
        x={hubX + hubW / 2}
        y={hubY + 50}
        textAnchor="middle"
        className="fill-ink-900 font-mono"
        fontSize={10.5}
        fontWeight={600}
      >
        Portal único
      </text>
    </svg>
  );
}
