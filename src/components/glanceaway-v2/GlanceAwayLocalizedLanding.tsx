import { notFound } from 'next/navigation';
import GlanceAwayLandingV2 from '@/components/glanceaway-v2/GlanceAwayLandingV2';
import { getAppLandingPage } from '@/content/appLandingPages';
import { getAppBySlug } from '@/content/apps';
import type { GlanceAwayLocale } from '@/content/glanceawayLanding';

/** A translated copy of the GlanceAway product page; store clicks are tagged per language. */
export default function GlanceAwayLocalizedLanding({ locale }: { locale: GlanceAwayLocale }) {
  const app = getAppBySlug('glanceaway');
  const content = app ? getAppLandingPage(app.slug) : undefined;
  if (!app || !content) notFound();
  return (
    <GlanceAwayLandingV2
      app={app}
      content={content}
      locale={locale}
      campaign={`landing_${locale.replace('-', '_')}`}
    />
  );
}
