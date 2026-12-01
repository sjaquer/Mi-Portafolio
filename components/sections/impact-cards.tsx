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
 * Impacto en producción (v8.0): una tarjeta por proyecto con la cifra, su fuente justo
 * debajo (base, periodo y método desde content/casos) y una micro-animación antes/después.
 * Sin JS propio: las animaciones son CSS y con movimiento reducido quedan en el estado final.
 */
export function ImpactCards({ items }: { items: readonly ImpactCard[] }) {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {items.map(({ c, org, motion }) => {
        const m = c.result;
        const countable = /^\D*\d+\D*$/.test(m.value);
        return (
          <li
            key={c.slug}
            className="case-card-surface flex flex-col rounded-lg border border-border bg-surface p-5 lg:p-6"
          >
            <h3 className="text-label-mono text-ink-500">{org}</h3>
            <p
              className={`mt-4 font-mono text-metric font-semibold tabular-nums ${isMeasured(m) ? "text-success-700" : "text-ink-900"}`}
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
            <p className="mt-2 text-body text-ink-900">{m.label}</p>
            <p className="mt-2 font-mono text-label text-ink-500">
              <span aria-hidden>* </span>
              <span className="sr-only">Fuente: </span>
              {m.context}
            </p>
            <div className="mt-auto pt-5">
              <div className="rounded-md border border-border bg-surface-muted p-4">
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

const mono = { className: "fill-ink-500 font-mono", fontSize: 13, fontWeight: 500 } as const;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/* ── Big Jack: carril con fricción (antes) vs. carril directo (después) ─────────
   El largo de cada carril es el tiempo por orden. Ambos avanzan al mismo ritmo; el de
   después termina en el 65 % del recorrido. Los cuadros del carril de antes son los
   traspasos manuales (leer, transcribir, avisar a cocina). */
function LanesMotion() {
  const x0 = 62;
  const L = 196;
  const fast = Math.round(L * 0.65);
  const lanes = [
    {
      y: 26,
      len: L,
      label: "Antes",
      end: "100 %",
      cls: "im-lane-slow",
      tone: "fill-border-strong",
    },
    {
      y: 74,
      len: fast,
      label: "Después",
      end: "65 %",
      cls: "im-lane-fast",
      tone: "fill-success-700",
    },
  ];
  return (
    <svg viewBox="0 0 280 100" className="block h-auto w-full" aria-hidden focusable="false">
      {lanes.map((ln) => (
        <g key={ln.label}>
          <text x={0} y={ln.y + 4} {...mono}>
            {ln.label}
          </text>
          <rect x={x0} y={ln.y - 1} width={L} height={2} rx={1} className="fill-border" />
          <rect
            x={x0}
            y={ln.y - 2}
            width={ln.len}
            height={4}
            rx={2}
            className={`im-trail ${ln.cls} ${ln.tone}`}
          />
          <circle
            cx={x0 + ln.len}
            cy={ln.y}
            r={5}
            className={`im-dot ${ln.cls} ${ln.tone}`}
            style={vars({ "--len": `${-ln.len}px` })}
          />
          <text x={x0 + ln.len} y={ln.y + 20} textAnchor="end" {...mono}>
            {ln.end}
          </text>
        </g>
      ))}
      {/* Traspasos manuales del flujo anterior. */}
      {[0.25, 0.5, 0.75].map((t) => (
        <rect
          key={t}
          x={x0 + L * t - 4}
          y={22}
          width={8}
          height={8}
          rx={2}
          className="fill-surface stroke-border-strong"
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
}

/* ── Difusión: una tanda manual a la vez vs. lotes en paralelo ──────────────── */
function BatchesMotion() {
  const W = 280;
  const batches = Array.from({ length: 8 }, (_, i) => i);
  return (
    <div>
      <svg viewBox="0 0 280 112" className="block h-auto w-full" aria-hidden focusable="false">
        <text x={0} y={10} {...mono}>
          Antes · a mano, por tandas
        </text>
        <rect x={0} y={18} width={W} height={5} rx={2.5} className="fill-border" />
        <rect
          x={0}
          y={18}
          width={W * 0.12}
          height={5}
          rx={2.5}
          className="im-trail im-batch-slow fill-border-strong"
        />
        <text x={0} y={44} {...mono}>
          Después · lotes en paralelo
        </text>
        {batches.map((i) => (
          <g key={i}>
            <rect x={0} y={52 + i * 7.5} width={W} height={4} rx={2} className="fill-border" />
            <rect
              x={0}
              y={52 + i * 7.5}
              width={W}
              height={4}
              rx={2}
              className="im-trail im-batch fill-success-700"
              style={vars({ "--i": i })}
            />
          </g>
        ))}
      </svg>
      <p className="mt-2 text-right font-mono text-label text-ink-700 tabular-nums">
        8 000 / 8 000 enviados
      </p>
    </div>
  );
}

/* ── Empleabilidad: tres plataformas de terceros convergen en una propia ───── */
function ConvergeMotion() {
  const hub = { x: 222, y: 52 };
  const sources = [
    { y: 16, label: "Bolsa" },
    { y: 52, label: "CV" },
    { y: 88, label: "Feria" },
  ];
  const sx = 70;
  return (
    <svg viewBox="0 0 280 108" className="block h-auto w-full" aria-hidden focusable="false">
      {sources.map((s, i) => (
        <g key={s.label}>
          <path
            d={`M${sx} ${s.y}C${sx + 70} ${s.y} ${hub.x - 80} ${hub.y} ${hub.x - 20} ${hub.y}`}
            className="fill-none stroke-border-strong"
            strokeWidth={1.5}
            strokeDasharray="3 4"
          />
          <text x={sx - 14} y={s.y + 4} textAnchor="end" {...mono}>
            {s.label}
          </text>
          <circle
            cx={sx}
            cy={s.y}
            r={6}
            className="fill-surface stroke-border-strong"
            strokeWidth={1.5}
          />
          {/* Copia que viaja al centro y se funde en él. */}
          <circle
            cx={hub.x}
            cy={hub.y}
            r={6}
            className="im-merge fill-ink-500"
            style={vars({ "--dx": `${sx - hub.x}px`, "--dy": `${s.y - hub.y}px`, "--i": i })}
          />
        </g>
      ))}
      <circle
        cx={hub.x}
        cy={hub.y}
        r={18}
        className="im-hub-ring fill-none stroke-success-700"
        strokeWidth={2}
      />
      <circle cx={hub.x} cy={hub.y} r={18} className="fill-success-700" />
      <text
        x={hub.x}
        y={hub.y + 4}
        textAnchor="middle"
        className="fill-surface font-mono"
        fontSize={12}
        fontWeight={600}
      >
        1
      </text>
      <text x={hub.x} y={hub.y + 38} textAnchor="middle" {...mono}>
        Propia
      </text>
    </svg>
  );
}
