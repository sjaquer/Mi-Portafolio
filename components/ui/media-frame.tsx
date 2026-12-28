import Image from "next/image";
import { ViewTransition } from "react";
import type { Icon } from "@tabler/icons-react";
import { Monogram } from "@/components/brand/wordmark";

interface Props {
  /** Ruta de la imagen (de `findImage`) o null para el placeholder de marca. */
  src: string | null;
  alt: string;
  ratio: "video" | "portrait" | "square";
  sizes: string;
  /** En Next.js 16 activa `preload` (reemplaza al `priority` deprecado) y prioridad de descarga alta. */
  priority?: boolean;
  /** Carga inmediata sin `<link rel="preload">` (imágenes secundarias sobre el pliegue). */
  eager?: boolean;
  /** Nombre compartido para `<ViewTransition>` (morph entre listado y detalle). */
  transitionName?: string;
  /** Ícono del placeholder; sin ícono se muestra el de marca. */
  icon?: Icon;
  /** Sin borde, radio ni fondo: para recortes especiales (hero con clip diagonal). */
  frameless?: boolean;
  className?: string;
}

const ratios = { video: "aspect-video", portrait: "aspect-4/5", square: "aspect-square" };

/**
 * Espacio de imagen (03-DESIGN.md §6.8): muestra la imagen si existe o, mientras tanto,
 * un placeholder de marca (fondo tonal + retícula + ícono), nunca un hueco vacío.
 * La proporción fija evita saltos de layout (CLS).
 */
export function MediaFrame({
  src,
  alt,
  ratio,
  sizes,
  priority,
  eager = false,
  transitionName,
  icon: PlaceholderIcon,
  frameless = false,
  className = "",
}: Props) {
  const frame = frameless ? "" : "rounded-lg border border-border bg-surface-muted";
  const node = (
    <div className={`relative overflow-hidden ${frame} ${ratios[ratio]} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority || undefined}
          fetchPriority={priority ? "high" : undefined}
          loading={!priority && eager ? "eager" : undefined}
          decoding="async"
          className="media-zoom object-cover object-top"
        />
      ) : (
        <div aria-hidden className="absolute inset-0 flex items-center justify-center">
          <div className="dot-grid-full absolute inset-0" />
          {PlaceholderIcon ? (
            <PlaceholderIcon size={48} stroke={1.25} className="media-zoom relative text-ink-500" />
          ) : (
            <Monogram className="media-zoom relative size-9" labelled={false} />
          )}
        </div>
      )}
    </div>
  );

  if (!transitionName) return node;
  return (
    <ViewTransition name={transitionName} share="morph" default="none">
      {node}
    </ViewTransition>
  );
}
