import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import Link from "next/link";
import { ConsentPreferencesButton } from "@/components/analytics/consent-banner";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/profile";
import { formatDate } from "@/lib/format";
import { footerNav } from "@/lib/nav";

const linkClass =
  "inline-flex min-h-control-md items-center text-small text-ink-700 underline-offset-4 hover:text-accent-600 hover:underline";

const socialButton =
  "relative inline-flex min-h-control-sm items-center gap-2 rounded-md before:absolute before:-inset-y-1 before:inset-x-0 before:content-[''] border border-border bg-surface px-3 text-small font-medium text-ink-700 transition-colors duration-150 ease-standard hover:border-border-strong hover:text-accent-600";

const legalLink =
  "inline-flex min-h-control-md items-center text-small text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline";

const social = [
  {
    href: profile.links.linkedin,
    label: "LinkedIn",
    cta: "footer_linkedin",
    Icon: IconBrandLinkedin,
  },
  {
    href: profile.links.github,
    label: "GitHub",
    cta: "footer_github",
    Icon: IconBrandGithub,
  },
  {
    href: `mailto:${profile.links.email}`,
    label: "Email",
    cta: "footer_email",
    Icon: IconMail,
  },
];

/** Pie minimalista compacto: wordmark, botones de contacto con ícono y navegación completa. */
export function Footer() {
  const buildDate = process.env.BUILD_DATE ?? profile.updatedAt;
  const year = new Date(buildDate).getFullYear();

  return (
    <footer className="border-t border-border bg-bg py-7">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <p className="font-display text-body font-bold text-ink-900">{profile.name}</p>
            <p className="mt-2 max-w-prose text-small text-ink-500">{profile.role}</p>
            <p className="mt-1 text-small text-ink-500">{profile.location} · remoto</p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-2">
            <p className="text-small font-semibold text-ink-900">Sitio</p>
            <ul className="mt-2 flex flex-col">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} data-cta={`footer_${item.cta}`} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Redes y contacto" className="col-span-2 md:col-span-3">
            <p className="text-small font-semibold text-ink-900">Redes y contacto</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {social.map(({ href, label, cta, Icon }) => (
                <li key={cta}>
                  <a
                    href={href}
                    data-cta={cta}
                    className={socialButton}
                    {...(!href.startsWith("mailto:") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <Icon size={16} stroke={1.6} aria-hidden />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal" className="col-span-2 md:col-span-3">
            <p className="text-small font-semibold text-ink-900">Legal</p>
            <ul className="mt-2 flex flex-col">
              <li>
                <Link href="/privacidad" data-cta="footer_privacy" className={legalLink}>
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" data-cta="footer_terms" className={legalLink}>
                  Condiciones de uso
                </Link>
              </li>
              <li>
                <ConsentPreferencesButton className={legalLink} />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-small text-ink-500">
            Actualizado: <time dateTime={buildDate}>{formatDate(buildDate)}</time>
          </p>
          <p className="text-small text-ink-500">
            © {year} {profile.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
