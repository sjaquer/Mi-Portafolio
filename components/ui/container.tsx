import type { ComponentProps } from "react";

/** Contenedor centrado de 1360 px, igual en todo el sitio para que la cabecera y el contenido se alineen. */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`mx-auto w-full max-w-editorial px-5 sm:px-6 lg:px-7 ${className}`}
      {...props}
    />
  );
}
