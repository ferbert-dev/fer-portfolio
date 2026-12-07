/**
 * Facts about Ferbert, in one place: change a value here and every page that
 * shows it (header, footer, contact, Impressum, search data) follows.
 * They are public and the same in every language, so they live in code, not
 * in environment variables; only the site address can also be overridden per
 * deployment with NEXT_PUBLIC_SITE_URL (see src/lib/seo.ts).
 *
 * Values the owner still has to supply are written in [SQUARE BRACKETS] and
 * rendered as-is, so they stay visible until they are replaced.
 */

/** A contact channel: where it links and what visitors read. */
export type Channel = { href: string; label: string };

export const site = {
  name: 'Ferbert',
  /** Public address of the site: used for canonical links, the sitemap and share previews. */
  url: 'https://iferbert.vercel.app',
  email: 'ferbertigo@gmail.com',
  phone: '+49 163 8731153',
  /** Booking page for the free call. While null, "Book a free call" leads to the contact form. */
  bookingUrl: null as string | null,

  /**
   * Umami Cloud analytics (decision 24): cookieless page views and the custom events in
   * docs/analytics.md. The website id is public (it is in every page). Set to null to switch off.
   */
  umami: { websiteId: '7b61741c-3926-4a44-8177-868523095cea', script: 'https://cloud.umami.is/script.js' } as { websiteId: string; script: string } | null,

  /**
   * Show the Impressum (company details below) on the legal page, in the footer and
   * in the search data. Off until Ferbert is registered (decision 22); while off,
   * /legal is the privacy notice only.
   */
  showImpressum: false,

  /** Company details for the Impressum and for search engines. */
  company: {
    legalName: '[LEGAL NAME, e.g. Ferbert S.L.]',
    street: '[STREET, POSTCODE]',
    city: 'Valencia',
    country: { en: 'Spain', de: 'Spanien' },
    countryCode: 'ES',
    representative: 'Igor Ferbert',
    register: '[REGISTRO MERCANTIL, ENTRY]',
    vatId: '[ES NIF / VAT NUMBER]',
  },

  /**
   * Contact channels. A channel is shown on the contact page only once it is set,
   * e.g. linkedin: { href: 'https://www.linkedin.com/company/…', label: 'Ferbert' }.
   */
  linkedin: null as Channel | null,
  whatsapp: null as Channel | null,
  telegram: null as Channel | null,
  x: null as Channel | null,
};

/** Languages of the site. English is the default; German is a placeholder until translated (see de.ts). */
export const locales = ['en', 'de'] as const;
export const defaultLocale: Locale = 'en';
export type Locale = (typeof locales)[number];
