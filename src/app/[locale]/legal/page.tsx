import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, site } from '@/content';
import { isLocale, localeHref } from '@/lib/i18n';
import { ArrowTile } from '@/components/ui/Button';
import { Page, PageHeader } from '@/components/ui/Layout';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/legal'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const l = getDictionary(locale).legal;
  return pageMetadata({ title: site.showImpressum ? l.metaTitle : l.privacyOnly.metaTitle, description: l.metaDescription, url: localeHref(locale, '/legal') });
}

export default async function LegalPage({ params }: PageProps<'/[locale]/legal'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = getDictionary(locale).legal;
  const c = site.company;
  const lb = l.impressum.labels;
  const impressum: [string, string][] = [
    [lb.company, c.legalName],
    [lb.address, `${c.street} ${c.city}, ${c.country[locale]}`],
    [lb.representative, c.representative],
    [lb.email, site.email],
    [lb.phone, site.phone],
    [lb.register, c.register],
    [lb.vatId, c.vatId],
  ];
  // While the Impressum is switched off (site.showImpressum), this is the privacy notice only.
  const toc = [
    ...(site.showImpressum ? [['impressum', l.impressum.title]] : []),
    ['privacy', l.privacy.title],
    ['ai', l.ai.title],
    ['rights', l.rights.title],
  ];
  const num = (id: string) => String(toc.findIndex(([t]) => t === id) + 1).padStart(2, '0');
  return (
    <Page>
      <PageHeader label={l.label} title={site.showImpressum ? l.title : l.privacyOnly.title} size="lg">
        <div className="legal-meta">
          <span className="mono">{l.updated}</span>
        </div>
      </PageHeader>
      <div className="lg-grid">
        <nav className="toc mono" aria-label={l.toc}>
          <span>{l.toc}</span>
          {toc.map(([id, title]) => (
            <a key={id} href={`#${id}`}>{title}<ArrowTile /></a>
          ))}
        </nav>
        <article className="art">
          {site.showImpressum ? (
            <section className="blk" id="impressum">
              <span className="mono">{num('impressum')}</span>
              <h2 className="md">{l.impressum.title}</h2>
              <dl className="imp">
                {impressum.map(([k, v]) => (
                  <div key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
          <section className="blk" id="privacy">
            <span className="mono">{num('privacy')}</span>
            <h2 className="md">{l.privacy.title}</h2>
            {l.privacy.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </section>
          <section className="blk" id="ai">
            <span className="mono">{num('ai')}</span>
            <h2 className="md">{l.ai.title}</h2>
            <ul className="chk">
              {l.ai.items.map((it) => (
                <li key={it}>
                  <span className="chk-dot" aria-hidden="true">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 5.3l2 2L8 3" /></svg>
                  </span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="blk" id="rights">
            <span className="mono">{num('rights')}</span>
            <h2 className="md">{l.rights.title}</h2>
            <p>{l.rights.before}<a href={`mailto:${site.email}`} className="c-tx">{site.email}</a>{l.rights.after}</p>
          </section>
        </article>
      </div>
    </Page>
  );
}
