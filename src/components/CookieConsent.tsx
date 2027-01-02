'use client';

import { getSiteCopy } from '@/content/siteCopy';
import {
  ANALYTICS_CHOICE_EVENT,
  type AnalyticsChoice,
  getNoticeScope,
  NOTICE_VERSION,
  readAnalyticsChoice,
  storeAnalyticsChoice,
} from '@/lib/cloudflareWebAnalytics';
import { detectLocaleFromPathname, localizedPath } from '@/lib/siteLocale';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const POLICY_VERSION = 5;
export const OPEN_COOKIE_SETTINGS_EVENT = 'gv:open-cookie-settings';
const hasConfiguredAnalytics = Boolean(
  process.env.NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim()
);

type ChoiceButtonsProps = {
  declineLabel: string;
  allowLabel: string;
  onChoose: (choice: AnalyticsChoice) => void;
};

// Declining must be as easy as allowing: same level, same size, same look.
function ChoiceButtons({ declineLabel, allowLabel, onChoose }: ChoiceButtonsProps) {
  const className =
    'min-h-11 min-w-0 flex-1 rounded-full border border-[#f7f3ec]/35 bg-[#1d2431] px-4 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-[#2a3344]';

  return (
    <div className="flex w-full gap-2.5">
      <button type="button" onClick={() => onChoose('no')} className={className}>
        {declineLabel}
      </button>
      <button type="button" onClick={() => onChoose('yes')} className={className}>
        {allowLabel}
      </button>
    </div>
  );
}

function createConsentId(): string {
  const cryptoApi = typeof window !== 'undefined' ? window.crypto : undefined;
  const randomUUID = cryptoApi?.randomUUID;

  if (typeof randomUUID === 'function') {
    return randomUUID.call(cryptoApi);
  }

  if (cryptoApi) {
    const bytes = new Uint8Array(16);
    cryptoApi.getRandomValues(bytes);
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function logChoice(scope: string, choice: AnalyticsChoice, locale: string): void {
  const payload = {
    consentId: createConsentId(),
    consentVersion: NOTICE_VERSION,
    policyVersion: POLICY_VERSION,
    scope,
    method: !hasConfiguredAnalytics
      ? 'acknowledge_notice'
      : choice === 'yes'
        ? 'accept_all'
        : 'reject_all',
    necessary: true,
    analytics: choice === 'yes',
    marketing: false,
    decidedAt: new Date().toISOString(),
    // Path only: query strings can carry campaign labels or personal data.
    pageUrl: window.location.origin + window.location.pathname,
    locale,
  };

  void fetch('/consent/log.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Cookie notice functionality remains fail-safe if the optional log is unavailable.
  });
}

function getPrivacyPath(
  pathname: string | null,
  locale: ReturnType<typeof detectLocaleFromPathname>
): string {
  const appPathMatch = pathname?.match(/^\/apps\/([^/]+)(?:\/|$)/);

  if (appPathMatch) {
    if (appPathMatch[1] === 'one-sentence') {
      return localizedPath(locale, '/privacy-statement');
    }

    return `/apps/${appPathMatch[1]}/privacy-statement/`;
  }

  if (
    typeof window !== 'undefined' &&
    window.location.hostname.toLowerCase() === 'glanceaway.georgevalandis.com'
  ) {
    return 'https://georgevalandis.com/apps/glanceaway/privacy-statement/';
  }

  return localizedPath(locale, '/privacy-statement');
}

export default function CookieConsent() {
  const pathname = usePathname();
  const locale = detectLocaleFromPathname(pathname);
  const copy = getSiteCopy(locale).consent;
  const scope = getNoticeScope(pathname);
  const privacyPath = getPrivacyPath(pathname, locale);
  // The preview homepage has the same control in its visible footer.
  // These pages offer the cookie settings in their own footer, so no floating button there.
  const hasFooterCookieLink = /^\/(?:de\/?)?(?:after-work-preview\/?)?$/.test(pathname ?? '');
  const [isMounted, setIsMounted] = useState(false);
  const [choice, setChoice] = useState<AnalyticsChoice | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const storedChoice = readAnalyticsChoice(scope);
      setChoice(storedChoice);
      setShowBanner(storedChoice === null);
      setShowDetails(false);
      setIsMounted(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [scope]);

  useEffect(() => {
    const openCookieSettings = () => {
      setShowBanner(false);
      setShowDetails(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openCookieSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openCookieSettings);
  }, []);

  // showModal() brings Escape, focus handling and an inert page behind the dialog.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!showDetails || !dialog) {
      return;
    }
    dialog.showModal();
    return () => dialog.close();
  }, [showDetails]);

  const closeDetails = () => {
    setShowDetails(false);
    if (choice === null) {
      setShowBanner(true);
    }
  };

  const choose = (nextChoice: AnalyticsChoice) => {
    storeAnalyticsChoice(scope, nextChoice);
    logChoice(scope, nextChoice, locale);
    setShowBanner(false);
    setShowDetails(false);

    if (choice === 'yes' && nextChoice === 'no') {
      // A beacon that is already running can only be stopped by loading the page again.
      window.location.reload();
      return;
    }

    setChoice(nextChoice);
    window.dispatchEvent(new Event(ANALYTICS_CHOICE_EVENT));
  };

  const actions = hasConfiguredAnalytics ? (
    <ChoiceButtons
      declineLabel={copy.declineButton}
      allowLabel={copy.allowButton}
      onChoose={choose}
    />
  ) : (
    <button
      type="button"
      onClick={() => choose('no')}
      className="min-h-11 w-full rounded-full border border-[#f7f3ec]/35 bg-[#1d2431] px-4 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-[#2a3344]"
    >
      {copy.continueButton}
    </button>
  );

  if (!isMounted) {
    return null;
  }

  return (
    <>
      {showBanner && !showDetails ? (
        <section
          aria-labelledby="cookie-notice-title"
          className="fixed inset-x-2.5 bottom-2.5 z-[1000] rounded-[20px] border border-[#f7f3ec]/15 bg-[#0c131f]/95 px-4 pb-4 pt-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl motion-safe:animate-[fadeIn_180ms_ease-out] sm:left-auto sm:right-5 sm:bottom-5 sm:w-[372px] sm:px-5 sm:pb-5 sm:pt-4"
        >
          <h2 id="cookie-notice-title" className="text-base font-semibold text-[#f7f3ec]">
            {hasConfiguredAnalytics ? copy.bannerTitle : copy.bannerTitleWithoutAnalytics}
          </h2>
          <p className="mt-1 text-[13.5px] leading-normal text-[#c3c7cf]">
            {hasConfiguredAnalytics
              ? copy.bannerDescription
              : copy.bannerDescriptionWithoutAnalytics}
          </p>
          <div className="mb-2 mt-1 flex flex-wrap gap-x-4 text-[13px] text-[#ff9b59] underline decoration-[#ff9b59]/40 underline-offset-[3px]">
            <button
              type="button"
              onClick={() => {
                setShowBanner(false);
                setShowDetails(true);
              }}
              className="py-1.5 underline decoration-[#ff9b59]/40 underline-offset-[3px] hover:text-[#ffb27b]"
            >
              {copy.detailsButton}
            </button>
            <Link href={privacyPath} className="py-1.5 hover:text-[#ffb27b]">
              {copy.bannerPrivacyLink}
            </Link>
            <Link href={localizedPath(locale, '/imprint')} className="py-1.5 hover:text-[#ffb27b]">
              {copy.imprintLink}
            </Link>
          </div>
          {actions}
        </section>
      ) : null}

      {showDetails ? (
        <dialog
          ref={dialogRef}
          aria-labelledby="cookie-details-title"
          onCancel={(event) => {
            event.preventDefault();
            closeDetails();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDetails();
            }
          }}
          className="mx-auto mb-6 mt-auto max-h-[calc(100dvh-3rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-[#f7f3ec]/15 bg-[#0c131f] text-[#f7f3ec] shadow-2xl shadow-black/60 backdrop:bg-black/70 motion-safe:animate-[fadeIn_180ms_ease-out] sm:my-auto"
        >
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-mono uppercase tracking-[0.2em] text-[#ff9b59]">
                  {copy.modalEyebrow}
                </p>
                <h2 id="cookie-details-title" className="text-2xl font-semibold text-white">
                  {copy.modalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-gray-300 transition-colors hover:bg-white/5"
              >
                {copy.close}
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 p-4">
                <div>
                  <p className="font-medium text-white">{copy.necessaryTitle}</p>
                  <p className="mt-1 text-sm text-gray-400">{copy.necessaryDescription}</p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {copy.activeLabel}
                </span>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-white/10 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <p className="font-medium text-white">{copy.analyticsTitle}</p>
                  <p className="mt-1 text-sm text-gray-400">
                    {hasConfiguredAnalytics
                      ? copy.analyticsDescription
                      : copy.analyticsNotConfiguredDescription}
                  </p>
                </div>
                <span
                  className={`shrink-0 self-start rounded-full px-3 py-1 text-xs font-semibold ${choice === 'yes' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-white/5 text-gray-300'}`}
                >
                  {!hasConfiguredAnalytics
                    ? copy.notUsedLabel
                    : choice === 'yes'
                      ? copy.enabledLabel
                      : copy.disabledLabel}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 p-4">
                <div>
                  <p className="font-medium text-white">{copy.marketingTitle}</p>
                  <p className="mt-1 text-sm text-gray-400">{copy.marketingDescription}</p>
                </div>
                <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-gray-300">
                  {copy.notUsedLabel}
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-gray-400">{copy.updateHint}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href={privacyPath} className="text-sm font-semibold text-[#ff9b59] hover:text-[#ffb27b]">
                {copy.privacyLink}
              </Link>
              <div className="w-full sm:ml-auto sm:w-72">{actions}</div>
            </div>
          </div>
        </dialog>
      ) : null}

      {choice !== null && !showBanner && !hasFooterCookieLink ? (
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="fixed bottom-4 right-4 z-[999] whitespace-nowrap rounded-full border border-[#f7f3ec]/15 bg-[#0c131f]/95 px-4 py-2 text-xs font-semibold text-gray-200 transition-colors hover:bg-white/10 sm:bottom-6 sm:right-6"
        >
          {copy.settingsButton}
        </button>
      ) : null}

    </>
  );
}
