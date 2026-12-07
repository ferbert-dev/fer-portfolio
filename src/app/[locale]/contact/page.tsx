import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, site, type Channel } from '@/content';
import { isLocale, localeHref } from '@/lib/i18n';
import { ArrowTile, ButtonFace } from '@/components/ui/Button';
import { Page, PageHeader, PageLead } from '@/components/ui/Layout';
import { ContactForm } from '@/components/contact/ContactForm';
import { tag } from '@/lib/analytics';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getDictionary(locale).contact;
  return pageMetadata({ title: c.metaTitle, description: c.lead, url: localeHref(locale, '/contact') });
}

const channels: Record<string, Channel | null> = {
  email: { href: `mailto:${site.email}`, label: site.email },
  linkedin: site.linkedin,
  whatsapp: site.whatsapp,
  telegram: site.telegram,
  x: site.x,
};

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getDictionary(locale).contact;
  const b = c.booking;
  const bookingInner = (
    <>
      <span className="mono bk-meta"><span className="c-tx">{b.label}</span><span>{b.format}</span></span>
      <span className="bk-copy">
        <span className="md">{b.title}</span>
        <span className="sub">{b.body}</span>
      </span>
      <span className="btn self-start"><ButtonFace label={getDictionary(locale).common.cta} icon="chevron" /></span>
    </>
  );

  return (
    <Page>
      <PageHeader label={c.label} title={c.title} width="11ch">
        <PageLead>{c.lead}</PageLead>
      </PageHeader>
      <div className="ct-grid">
        <div className="ct-left">
          {site.bookingUrl ? (
            <a href={site.bookingUrl} className="panel dots bk" {...tag('cta_click', 'contact', 'booking')}>{bookingInner}</a>
          ) : (
            <a href="#contact-form" className="panel dots bk" {...tag('cta_click', 'contact', 'booking')}>{bookingInner}</a>
          )}
          <div className="panel ct-ch">
            <div className="mono ct-ch-h">{c.other}</div>
            {/* Only channels that are set in site.ts. */}
            {c.channels.map((ch) => {
              const link = channels[ch.key];
              if (!link) return null;
              return (
                <a key={ch.key} className="ch" href={link.href} {...tag('contact_channel', 'contact', ch.key)}>
                  <span className="mono ch-name">{ch.name}</span>
                  <span className="sub ch-handle">{link.label}</span>
                  <ArrowTile />
                </a>
              );
            })}
          </div>
        </div>
        <div className="panel lift ct-form">
          <ContactForm form={c.form} sent={c.sent} privacyHref={localeHref(locale, '/legal#privacy')} />
        </div>
      </div>
    </Page>
  );
}
