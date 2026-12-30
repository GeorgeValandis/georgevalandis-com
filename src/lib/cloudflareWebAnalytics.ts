import { isAfterWorkFeedbackPath } from '@/lib/afterWorkFeedback';

// Raise the version whenever the notice changes in substance: everyone is asked again.
export const NOTICE_VERSION = 5;
export const ANALYTICS_CHOICE_EVENT = 'gv:analytics-choice';

const NOTICE_COOKIE_KEY = 'gv_cookie_notice';
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;
// Written by earlier versions when a visitor switched analytics off. Still counts as "no".
const LEGACY_OPTOUT_COOKIE = 'gv_analytics_optout';

export type AnalyticsChoice = 'yes' | 'no';

export function getNoticeScope(pathname: string | null): string {
  const appPathMatch = pathname?.match(/^\/apps\/([^/]+)(?:\/|$)/);

  if (appPathMatch) {
    return `app:${appPathMatch[1]}`;
  }

  if (
    typeof window !== 'undefined' &&
    window.location.hostname.toLowerCase() === 'glanceaway.georgevalandis.com'
  ) {
    return 'app:glanceaway';
  }

  return 'site';
}

function getCookieName(scope: string): string {
  return `${NOTICE_COOKIE_KEY}_${scope.replace(/[^a-z0-9_-]/gi, '_')}`;
}

function hasCookie(value: string): boolean {
  return document.cookie.split(';').some((cookie) => cookie.trim() === value);
}

/** The visitor's stored choice for this scope, or null if they have not been asked yet. */
export function readAnalyticsChoice(scope: string): AnalyticsChoice | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const name = getCookieName(scope);
  if (hasCookie(`${name}=${NOTICE_VERSION}-yes`)) {
    return 'yes';
  }
  if (hasCookie(`${name}=${NOTICE_VERSION}-no`) || hasCookie(`${LEGACY_OPTOUT_COOKIE}=1`)) {
    return 'no';
  }
  return null;
}

export function storeAnalyticsChoice(scope: string, choice: AnalyticsChoice): void {
  document.cookie = `${getCookieName(scope)}=${NOTICE_VERSION}-${choice}; Max-Age=${COOKIE_MAX_AGE_SECONDS}; Path=/; SameSite=Lax; Secure`;

  if (choice === 'yes') {
    document.cookie = `${LEGACY_OPTOUT_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax; Secure`;
  }
}

/** Analytics may only run after "Allow" in the scope of the page that is being viewed. */
export function isAnalyticsAllowed(pathname: string | null): boolean {
  return (
    !isAfterWorkFeedbackPath(pathname) && readAnalyticsChoice(getNoticeScope(pathname)) === 'yes'
  );
}
