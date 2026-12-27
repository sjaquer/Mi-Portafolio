"use client";

import { startTransition, useState, ViewTransition } from "react";
import { PostCard } from "@/components/ui/post-card";
import { pillarLabel, type Note, type Pillar } from "@/content/notas";

export interface NoteItem {
  n: Note;
  minutes: number;
}

/** Índice de notas con filtro por pilar (02-PRD.md §8.6). Conteo anunciado con aria-live. */
export function NoteList({ items }: { items: NoteItem[] }) {
  const [filter, setFilter] = useState<Pillar | "all">("all");
  const pillars = (Object.keys(pillarLabel) as Pillar[]).filter((p) =>
    items.some((i) => i.n.pillar === p),
  );
  const shown = filter === "all" ? items : items.filter((i) => i.n.pillar === filter);

  const chip = (value: Pillar | "all", label: string, count: number) => (
    <li key={value} className="shrink-0">
      <button
        type="button"
        aria-pressed={filter === value}
        data-cta={`notes_filter_${value}`}
        onClick={() => startTransition(() => setFilter(value))}
        className="inline-flex min-h-control-md items-center gap-2 rounded-md border border-border bg-surface px-4 text-small font-medium whitespace-nowrap text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-ink-900 aria-pressed:border-ink-900 aria-pressed:bg-ink-900 aria-pressed:text-bg"
      >
        {label}
        <span className="font-medium opacity-70">{count}</span>
      </button>
    </li>
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <ul
          aria-label="Filtrar notas por pilar"
          className="scroll-fade-x flex max-w-full [scrollbar-width:none] gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible"
        >
          {chip("all", "Todas", items.length)}
          {pillars.map((p) =>
            chip(p, pillarLabel[p], items.filter((i) => i.n.pillar === p).length),
          )}
        </ul>
        <p aria-live="polite" className="text-small text-ink-500">
          {shown.length} {shown.length === 1 ? "nota" : "notas"}
        </p>
      </div>
      <ViewTransition>
        <ol className="flex flex-col">
          {shown.map(({ n, minutes }, idx) => (
            <li
              key={n.slug}
              className={`reveal py-6 ${idx > 0 ? "border-t border-border" : "pt-0"}`}
            >
              <PostCard n={n} minutes={minutes} variant="row" transitionMedia />
            </li>
          ))}
        </ol>
      </ViewTransition>
    </>
  );
}
