import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import Link from "next/link";
import { ConsentPreferencesButton } from "@/components/analytics/consent-banner";
import { BackToTop } from "@/components/editorial/back-to-top";
import { Container } from "@/components/ui/container";
import { profile } from "@/content/profile";
import { formatDate } from "@/lib/format";
import { footerNav } from "@/lib/nav";

const linkClass =
  "inline-flex min-h-control-md items-center text-small text-ink-700 underline-offset-4 hover:text-accent-600 hover:underline";

const legalLink =
  "inline-flex min-h-control-md items-center text-left text-small text-ink-500 underline-offset-4 hover:text-ink-900 hover:underline";

const socialButton =
  "inline-flex min-h-control-md items-center gap-2 text-small text-ink-700 underline-offset-4 hover:text-accent-600 hover:underline";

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
    label: "Correo",
    cta: "footer_email",
    Icon: IconMail,
  },
];

/** Footer bookend editorial: firma monumental, botón volver arriba y navegación completa. */
export function Footer() {
  const buildDate = process.env.BUILD_DATE ?? profile.updatedAt;
  const year = new Date(buildDate).getFullYear();

  return (
    <footer className="on-ink overflow-x-clip border-t border-border bg-bg pt-8 pb-6 text-ink-700">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-display text-[clamp(2.5rem,11vw,5.75rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-ink-900">
              {profile.handle}
            </p>
            <p className="max-w-prose text-body text-ink-700">{profile.role}</p>
          </div>
          <BackToTop />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-border pt-6 lg:grid-cols-12">
          <nav aria-label="Pie de página" className="lg:col-span-3">
            <p className="text-micro font-semibold text-ink-900">Sitio</p>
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

          <nav aria-label="Redes y contacto" className="lg:col-span-4">
            <p className="text-micro font-semibold text-ink-900">Redes</p>
            <ul className="mt-2 flex flex-col">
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
                    <Icon size={16} stroke={1.6} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal" className="lg:col-span-2">
            <p className="text-micro font-semibold text-ink-900">Legal</p>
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

          <div className="col-span-2 flex flex-col gap-1 text-small text-ink-500 lg:col-span-3 lg:items-end lg:text-right">
            <p>{profile.location} · Remoto</p>
            <p>
              Actualizado: <time dateTime={buildDate}>{formatDate(buildDate)}</time>
            </p>
            <p>
              © {year} {profile.name}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
