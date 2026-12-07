import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content';
import { isLocale, localeHref } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { Page, PageHeader, PageLead } from '@/components/ui/Layout';
import { BlogList } from '@/components/blog/BlogList';

export async function generateMetadata({ params }: PageProps<'/[locale]/blog'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  // Not linked until there are real posts (decision 17), so keep the placeholder page out of search.
  const b = getDictionary(locale).blog;
  return { ...pageMetadata({ title: b.metaTitle, description: b.lead, url: localeHref(locale, '/blog'), canonical: false }), robots: { index: false, follow: false } };
}

export default async function BlogPage({ params }: PageProps<'/[locale]/blog'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const blog = getDictionary(locale).blog;
  return (
    <Page>
      <PageHeader label={blog.label} title={blog.title} width="12ch" tight>
        <PageLead>{blog.lead}</PageLead>
      </PageHeader>
      <BlogList blog={blog} />
    </Page>
  );
}
