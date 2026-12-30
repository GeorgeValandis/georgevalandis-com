'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ANALYTICS_CHOICE_EVENT, isAnalyticsAllowed } from '@/lib/cloudflareWebAnalytics';

const cloudflareWebAnalyticsToken = process.env.NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();

export default function CloudflareWebAnalytics() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const update = () => setAllowed(isAnalyticsAllowed(pathname));

    update();
    window.addEventListener(ANALYTICS_CHOICE_EVENT, update);
    return () => window.removeEventListener(ANALYTICS_CHOICE_EVENT, update);
  }, [pathname]);

  // A loaded beacon keeps running across client-side navigation. Links to pages without
  // consent therefore bypass the router, so the next document starts without the beacon.
  useEffect(() => {
    if (!allowed) {
      return;
    }

    const leaveWithFullPageLoad = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link && link.origin === window.location.origin && !isAnalyticsAllowed(link.pathname)) {
        event.stopPropagation();
      }
    };

    window.addEventListener('click', leaveWithFullPageLoad, true);
    return () => window.removeEventListener('click', leaveWithFullPageLoad, true);
  }, [allowed]);

  if (!cloudflareWebAnalyticsToken || !allowed) {
    return null;
  }

  return (
    <Script
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: cloudflareWebAnalyticsToken })}
      strategy="afterInteractive"
    />
  );
}
