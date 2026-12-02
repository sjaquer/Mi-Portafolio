/** Lista editorial limpia de stack o tecnologías sin cajas ni píldoras (v10.0). */
export function Tag({ children }: { children: string }) {
  return <span className="text-small text-ink-700">{children}</span>;
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <p className="text-small text-ink-700" aria-label={label}>
      {items.join(" · ")}
    </p>
  );
}
