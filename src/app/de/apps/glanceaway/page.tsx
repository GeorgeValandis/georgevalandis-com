import GlanceAwayLocalizedLanding from '@/components/glanceaway-v2/GlanceAwayLocalizedLanding';
import { glanceAwayLandingMetadata } from '@/content/glanceawayLanding/metadata';

export const metadata = glanceAwayLandingMetadata('de');

export default function GermanGlanceAwayPage() {
  return <GlanceAwayLocalizedLanding locale="de" />;
}
