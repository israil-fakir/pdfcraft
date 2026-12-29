import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { locales, type Locale } from '@/lib/i18n/config';
import { generateBaseMetadata } from '@/lib/seo';
import { getStudioText } from '@/config/studio-text';
import StudioPageClient from './StudioPageClient';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface StudioPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: StudioPageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = locales.includes(locale as Locale) ? (locale as Locale) : 'en';
  const ui = getStudioText(validLocale).page;

  return generateBaseMetadata({
    locale: validLocale,
    path: '/studio',
    title: ui.title,
    description: ui.description,
  });
}

export default async function StudioPage({ params }: StudioPageProps) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  return <StudioPageClient locale={locale as Locale} />;
}
