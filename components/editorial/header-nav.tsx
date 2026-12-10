"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/nav";

/**
 * Navegación principal desktop: en la portada destaca la sección visible mediante
 * un único `IntersectionObserver`; en rutas interiores usa `usePathname()`.
 */
export function HeaderNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [visibleSection, setVisibleSection] = useState<string | null>(null);

  useEffect(() => {
    if (!isHome) return;
    const ids = mainNav.map((item) => item.sectionId);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible[0]?.target.id) {
          setVisibleSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {mainNav.map((item) => {
          const active = isHome
            ? visibleSection === item.sectionId
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                data-cta={`nav_${item.cta}`}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-control-md items-center px-3 text-small font-semibold transition-colors duration-150 ease-standard ${
                  active ? "text-ink-900" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-[6px] h-[2px] bg-accent-600"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
