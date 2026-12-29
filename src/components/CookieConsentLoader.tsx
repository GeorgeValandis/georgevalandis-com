'use client';

import CookieConsent from '@/components/CookieConsent';
import { isAfterWorkFeedbackPath } from '@/lib/afterWorkFeedback';
import { usePathname } from 'next/navigation';

export default function CookieConsentLoader() {
  return isAfterWorkFeedbackPath(usePathname()) ? null : <CookieConsent />;
}
