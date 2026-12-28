import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GlanceAwayGuidePage from '@/components/GlanceAwayGuidePage';
import { getAppBySlug } from '@/content/apps';
import { glanceAwayGuidePagePath } from '@/content/glanceawayGuides';
import { glanceAwayTimerGuideDe as guide } from '@/content/glanceawayGuidesDe';
import { canonicalPath, localizedAlternates } from '@/lib/seo';

const path = canonicalPath(glanceAwayGuidePagePath(guide));
const ogImage = {
  url: '/apps/glanceaway/mac/overlay.webp',
  alt: 'GlanceAway-Vollbildpause auf dem Mac.',
};

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  keywords: [guide.primaryKeyword, ...guide.secondaryKeywords],
  alternates: {
    canonical: path,
    languages: localizedAlternates(guide.alternatePath ?? path, path),
  },
  // Safari Smart App Banner for GlanceAway on iPhone, with the page's campaign so banner installs show up in App Analytics.
  other: {
    'apple-itunes-app': `app-id=6751297230, affiliate-data=ct=${guide.campaign}_banner&pt=126900140`,
  },
  openGraph: {
    type: 'article',
    locale: 'de_DE',
    title: guide.title,
    description: guide.description,
    url: path,
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: guide.title,
    description: guide.description,
    images: [ogImage.url],
  },
};

export default function GermanTimerGuideRoute() {
  const app = getAppBySlug('glanceaway');

  if (!app) {
    notFound();
  }

  return <GlanceAwayGuidePage app={app} guide={guide} />;
}
