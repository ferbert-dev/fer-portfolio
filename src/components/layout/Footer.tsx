import Link from 'next/link';
import type { Dictionary, Locale } from '@/content';
import { site } from '@/content';
import { localeHref } from '@/lib/i18n';
import { tag } from '@/lib/analytics';

export function Footer({ locale, footer }: { locale: Locale; footer: Dictionary['footer'] }) {
  return (
    <footer className="ftr">
      <div className="panel ftr-panel">
        <div className="ftr-main">
          <a href={`mailto:${site.email}`} className="ftr-mail" {...tag('email_click', 'footer')}>{site.email}</a>
          <div className="mono ftr-pills">
            {footer.links.map((l) => (
              <Link key={l.href} className="pill navl ftr-pill" href={localeHref(locale, l.href)} {...tag('nav_click', 'footer', l.href)}>{l.label}</Link>
            ))}
          </div>
        </div>
        <div className="mono ftr-side">
          <span className="ftr-links">
            {site.github ? <a className="navl ftr-link" href={site.github.href} {...tag('nav_click', 'footer', 'github')}>{footer.github}</a> : null}
            {site.showImpressum ? <Link className="navl ftr-link" href={localeHref(locale, '/legal#impressum')} {...tag('nav_click', 'footer', 'impressum')}>{footer.impressum}</Link> : null}
            <Link className="navl ftr-link" href={localeHref(locale, '/legal#privacy')} {...tag('nav_click', 'footer', 'privacy')}>{footer.privacy}</Link>
          </span>
          <span>© {new Date().getFullYear()} {site.name}, {site.company.city}, {site.company.country[locale]}</span>
        </div>
      </div>
    </footer>
  );
}
