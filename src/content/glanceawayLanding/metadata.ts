import type { Metadata } from 'next';
import { getAppLandingPage } from '@/content/appLandingPages';
import {
  getGlanceAwayLandingCopy,
  getGlanceAwayLocale,
  glanceAwayLandingAlternates,
  glanceAwayLandingPath,
  type GlanceAwayLocale,
} from '@/content/glanceawayLanding';

/** Title, description, canonical and hreflang for one language version of the product page. */
export function glanceAwayLandingMetadata(locale: GlanceAwayLocale): Metadata {
  const copy = getGlanceAwayLandingCopy(locale);
  const path = glanceAwayLandingPath(locale);
  const landingPage = getAppLandingPage('glanceaway');
  const image = landingPage?.screenshots[0];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: path,
      languages: glanceAwayLandingAlternates(),
    },
    openGraph: {
      type: 'website',
      locale: getGlanceAwayLocale(locale)?.ogLocale,
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: path,
      images: image ? [{ url: image.src, alt: image.alt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: image ? [image.src] : undefined,
    },
    ...(landingPage?.smartAppBanner
      ? { other: { 'apple-itunes-app': landingPage.smartAppBanner } }
      : {}),
  };
}
