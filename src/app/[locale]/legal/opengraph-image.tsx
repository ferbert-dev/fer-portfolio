import { getDictionary, locales, site } from '@/content';
import { isLocale } from '@/lib/i18n';
import { ogSize, shareImage } from '@/lib/og';

/** Share preview (og:image) of the legal page: the same headline the page shows. */
export const alt = 'Ferbert privacy';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : 'en');
  const l = t.legal;
  return shareImage({ title: site.showImpressum ? l.title : l.privacyOnly.title, label: l.label, tagline: t.header.tagline });
}
