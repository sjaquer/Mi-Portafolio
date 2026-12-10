import type { ComponentProps } from "react";

interface Props extends ComponentProps<"div"> {
  /** Contenedor editorial amplio de 1360 px para la narrativa de portada. */
  editorial?: boolean;
}

/** Contenedor centrado (1120 px por defecto o 1360 px en modo editorial). */
export function Container({ className = "", editorial = false, ...props }: Props) {
  const width = editorial
    ? "max-w-editorial px-5 sm:px-6 lg:px-7"
    : "max-w-content px-4 md:px-5 lg:px-6";
  return <div className={`mx-auto w-full ${width} ${className}`} {...props} />;
}
