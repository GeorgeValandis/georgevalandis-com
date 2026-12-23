'use client';

import { getGlanceAwayLocale } from '@/content/glanceawayLanding';
import { detectLocaleFromPathname } from '@/lib/siteLocale';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function HtmlLangSync() {
  const pathname = usePathname();

  useEffect(() => {
    // Translated GlanceAway pages carry their own language in the first path segment.
    const prefix = pathname?.match(/^\/([a-z]{2}(?:-[a-z]+)?)\/apps\/glanceaway(?:\/|$)/)?.[1];
    document.documentElement.lang =
      (prefix && getGlanceAwayLocale(prefix)?.hreflang) || detectLocaleFromPathname(pathname);
  }, [pathname]);

  return null;
}
