import { getDictionary, locales } from '@/content';
import { isLocale } from '@/lib/i18n';
import { ogSize, shareImage } from '@/lib/og';

/** Share preview (og:image) of the contact page: its own headline. */
export const alt = 'Contact Ferbert';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : 'en');
  return shareImage({ title: t.contact.title, label: t.contact.label, tagline: t.header.tagline });
}
