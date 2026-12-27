"use client";

import { startTransition, useState, ViewTransition } from "react";
import { CaseArticle } from "@/components/ui/case-article";
import { caseTypeLabel, type CaseStudy, type CaseType } from "@/content/casos";

/**
 * Listado de casos con filtro por tipo (02-PRD.md §8.2), en formato de índice de
 * artículos. El conteo se anuncia con aria-live.
 */
export interface CaseItem {
  c: CaseStudy;
}

export function CaseGrid({ items }: { items: CaseItem[] }) {
  const cases = items.map((i) => i.c);
  const [filter, setFilter] = useState<CaseType | "all">("all");
  const types = (Object.keys(caseTypeLabel) as CaseType[]).filter((t) =>
    cases.some((c) => c.type === t),
  );
  const shown = filter === "all" ? items : items.filter((i) => i.c.type === filter);

  const chip = (value: CaseType | "all", label: string) => (
    <li key={value} className="shrink-0">
      <button
        type="button"
        aria-pressed={filter === value}
        data-cta={`projects_filter_${value}`}
        onClick={() => startTransition(() => setFilter(value))}
        className="inline-flex min-h-control-md items-center gap-2 rounded-md border border-border bg-surface px-4 text-small font-medium whitespace-nowrap text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-ink-900 aria-pressed:border-ink-900 aria-pressed:bg-ink-900 aria-pressed:text-bg"
      >
        {label}
      </button>
    </li>
  );

  return (
    <>
      <div className="mb-6">
        <ul
          aria-label="Filtrar casos por tipo"
          className="scroll-fade-x flex max-w-full [scrollbar-width:none] gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible"
        >
          {chip("all", "Todos")}
          {types.map((t) => chip(t, caseTypeLabel[t]))}
        </ul>
        <p aria-live="polite" className="sr-only">
          {shown.length} {shown.length === 1 ? "caso" : "casos"}
        </p>
      </div>
      {/* Índice de artículos: el primero destacado, el resto en filas (§19.2). */}
      <ViewTransition>
        <ol className="flex flex-col">
          {shown.map(({ c }, idx) => (
            <li
              key={c.slug}
              className={`reveal py-5 sm:py-7 ${idx > 0 ? "border-t border-border" : "pt-0"}`}
            >
              <CaseArticle c={c} variant={idx === 0 ? "featured" : "row"} headingLevel="h3" />
            </li>
          ))}
        </ol>
      </ViewTransition>
    </>
  );
}
