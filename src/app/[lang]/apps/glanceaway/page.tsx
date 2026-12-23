import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GlanceAwayLocalizedLanding from '@/components/glanceaway-v2/GlanceAwayLocalizedLanding';
import { glanceAwayLocales, isGlanceAwayLocale } from '@/content/glanceawayLanding';
import { glanceAwayLandingMetadata } from '@/content/glanceawayLanding/metadata';

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

/** English lives at /apps/glanceaway/ and German under the static /de/ tree. */
export function generateStaticParams() {
  return glanceAwayLocales
    .filter((locale) => locale.code !== 'en' && locale.code !== 'de')
    .map((locale) => ({ lang: locale.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isGlanceAwayLocale(lang) ? glanceAwayLandingMetadata(lang) : {};
}

export default async function LocalizedGlanceAwayPage({ params }: Props) {
  const { lang } = await params;
  if (!isGlanceAwayLocale(lang) || lang === 'en' || lang === 'de') notFound();
  return <GlanceAwayLocalizedLanding locale={lang} />;
}
