import { site } from '@/content';

/** Public address of the site. NEXT_PUBLIC_SITE_URL overrides it, for example on a custom domain. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? site.url).replace(/\/$/, '');

/**
 * Company facts for search engines (schema.org JSON-LD). Only values that are
 * known and already shown on the site: nothing here may be invented.
 */
export function organizationJsonLd(description: string): string {
  const profiles = [site.linkedin, site.x].flatMap((c) => (c ? [c.href] : []));
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    description,
    email: site.email,
    // Phone and address are published with the Impressum only (site.showImpressum).
    ...(site.showImpressum ? { telephone: site.phone, address: { '@type': 'PostalAddress', addressLocality: site.company.city, addressCountry: site.company.countryCode } } : {}),
    areaServed: 'Europe',
    ...(profiles.length ? { sameAs: profiles } : {}),
  };
  // "<" is escaped so the copy can never close the script tag.
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Page metadata with its own link preview. Next merges metadata shallowly, so a
 * page that sets openGraph or twitter replaces the layout's whole object: every
 * field the preview needs is repeated here. The image comes from the nearest
 * opengraph-image file and is added by Next.
 */
export function pageMetadata({ title, description, url, canonical = true }: { title: string; description: string; url: string; canonical?: boolean }) {
  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical: url } } : {}),
    openGraph: { title, description, url, type: 'website' as const, siteName: site.name },
    twitter: { card: 'summary_large_image' as const, title, description },
  };
}
