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
 * Ícono de marca: símbolo «Ruta» sobre su placa (§3.2). Una S que recorre los pasos y
 * termina en el resultado, en cobalto. La placa usa tinta y en tema oscuro se invierte sola
 * (versión negativa), porque `ink-900` y `bg` intercambian valores.
 */
export function Monogram({
  className,
  labelled = true,
  small = false,
}: Props & {
  /** Huecos más abiertos para 32 px o menos (§3.3): header, favicon. */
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
      <path d={v.route} className="fill-bg" />
      <path d={v.result} className="fill-brand-on-ink" />
    </svg>
  );
}
