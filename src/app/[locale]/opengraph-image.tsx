import { getDictionary, locales } from '@/content';
import { isLocale } from '@/lib/i18n';
import { ogSize, shareImage } from '@/lib/og';

/** Share preview (og:image) of the home page and of pages without their own: the hero headline. */
export const alt = 'Ferbert, AI process analysis and agents';
export const size = ogSize;
export const contentType = 'image/png';

/** Drawn once per language at build time, like the pages. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : 'en');
  return shareImage({ title: t.home.hero.title, label: t.home.hero.label, tagline: t.header.tagline });
}
