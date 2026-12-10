import { symbolPath, wordmarkPath } from "@/components/brand/paths";

interface Props {
  className?: string;
  /** false si el texto ya está presente al lado (evita lectura doble). */
  labelled?: boolean;
}

/** Wordmark principal (03-DESIGN.md §3.1). Hereda el color con currentColor. */
export function Wordmark({ className, labelled = true }: Props) {
  return (
    <svg
      viewBox={wordmarkPath.viewBox}
      className={className}
      fill="currentColor"
      {...(labelled ? { role: "img", "aria-label": "Sebastián Jaque" } : { "aria-hidden": true })}
    >
      <path d={wordmarkPath.d} />
    </svg>
  );
}

/**
 * Ícono de marca: símbolo «Convergencia» sobre su placa (§3.2, v9.0). Tres entradas que
 * se juntan en una salida cobalto. La placa usa tinta y en tema oscuro se invierte sola
 * (versión negativa), porque `ink-900` y `bg` intercambian valores.
 */
export function Monogram({
  className,
  labelled = true,
  small = false,
}: Props & {
  /** Trazo grueso para 32 px o menos (§3.3): header, favicon. */
  small?: boolean;
}) {
  const v = small ? symbolPath.small : symbolPath.normal;
  return (
    <svg
      viewBox={symbolPath.viewBox}
      className={className}
      {...(labelled ? { role: "img", "aria-label": "Sebastián Jaque" } : { "aria-hidden": true })}
    >
      <rect width="64" height="64" rx={symbolPath.radius} className="fill-ink-900" />
      <path d={v.inputs.d} transform={v.inputs.transform} className="fill-bg" />
      <path d={v.output.d} transform={v.output.transform} className="fill-brand-on-ink" />
    </svg>
  );
}
