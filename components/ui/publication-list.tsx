import { IconArrowUpRight } from "@tabler/icons-react";
import { profile } from "@/content/profile";
import { formatDate } from "@/lib/format";

/** Publicaciones académicas (fuente: content/profile.ts). */
export function PublicationList({ cta }: { cta: string }) {
  return (
    <ul className="flex flex-col gap-5">
      {profile.publications.map((p) => (
        <li key={p.doi} className="flex max-w-prose flex-col gap-2">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cta={cta}
            className="inline-flex min-h-control-md items-center gap-2 font-semibold text-ink-900 underline-offset-4 hover:text-accent-600 hover:underline"
          >
            <cite lang="en" className="not-italic">
              {p.title}
            </cite>
            <IconArrowUpRight size={16} stroke={1.5} aria-hidden className="shrink-0" />
          </a>
          <p className="text-small text-ink-500">
            {p.role} · {p.journal} · <time dateTime={p.date}>{formatDate(p.date)}</time> · indexado
            en {p.indexedIn}
          </p>
          <p className="text-small text-ink-700">
            {p.summary} Mi aporte: {p.contribution}
          </p>
        </li>
      ))}
    </ul>
  );
}
