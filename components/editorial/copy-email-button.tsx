"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

/**
 * Botón de copiado de correo en un clic con respaldo seguro y anuncio `aria-live="polite"`.
 */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = email;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    }
  }

  const Icon = copied ? IconCheck : IconCopy;

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      data-cta="contact_copy_email"
      className={`inline-flex min-h-control-md w-full items-center justify-center gap-2 rounded-md border px-4 text-small font-semibold transition-colors duration-150 ease-standard sm:w-auto ${
        copied
          ? "border-success-700 bg-surface text-success-700"
          : "border-border-strong bg-surface text-ink-900 hover:border-ink-900 hover:text-accent-600"
      }`}
    >
      <Icon size={17} stroke={1.6} aria-hidden="true" />
      <span aria-live="polite">{copied ? "Correo copiado ✓" : email}</span>
    </button>
  );
}
