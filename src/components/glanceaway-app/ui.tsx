import { absoluteUrl } from '@/lib/seo';
import { AppEntry } from '@/content/apps';
import { ChevronDown, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { ReactNode } from 'react';
import styles from './app.module.css';

/** The store icon at the small size these pages need. */
export const APP_ICON = '/apps/glanceaway/art/app-icon.webp';

/** Eye, dots and window from the app's break screen. */
export function BreakArtwork({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 44" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 22c7-10 14-14 21-14s14 4 21 14c-7 10-14 14-21 14S10 32 3 22Z" />
      <circle cx="24" cy="22" r="8.5" fill="currentColor" stroke="none" />
      <circle cx="24" cy="22" r="3.2" fill="#fff" stroke="none" />
      <g fill="currentColor" stroke="none">
        <circle cx="59" cy="22" r="2.4" />
        <circle cx="69" cy="22" r="1.8" opacity=".6" />
        <circle cx="78" cy="22" r="1.4" opacity=".35" />
      </g>
      <rect x="91" y="3" width="56" height="38" rx="5" />
      <g fill="currentColor" stroke="none">
        <path d="M92 40V34q12-5 26-2t28-3v11Z" opacity=".35" />
        <path d="m119 9 7 11h-3.500l5.500 9h-7.500v7h-3v-7H110l5.500-9H112Z" />
        <path d="m101 23 4 7h-2l3 5h-10l3-5h-2ZM137 21l4 7h-2l3 6h-10l3-6h-2Z" opacity=".6" />
      </g>
      <path d="M119 3v4M91 20h17M130 20h17" />
    </svg>
  );
}

/** Progress ring of the app; with `dot` a bright point marks the current position. */
export function Arc({ progress, width, dot = false }: { progress: number; width: number; dot?: boolean }) {
  const radius = 50 - width / 2;
  const length = 2 * Math.PI * radius;
  const angle = progress * 2 * Math.PI;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--track)" strokeWidth={width} />
      <circle
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        stroke="var(--kind, #2bc39c)"
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={length}
        strokeDashoffset={length * (1 - progress)}
      />
      {dot && progress > 0.01 && progress < 1 ? (
        <circle cx={50 + radius * Math.cos(angle)} cy={50 + radius * Math.sin(angle)} r="4" fill="#fff" />
      ) : null}
    </svg>
  );
}

export function AppHeader({
  title,
  href,
  storeHref,
  storeLabel = 'Get the app',
  nofollow = false,
}: {
  title: string;
  href: string;
  storeHref?: string;
  storeLabel?: string;
  nofollow?: boolean;
}) {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
      {/* Plain link on purpose: a full page load lets campaign.js tag the store links. */}
      <a href={href} className="inline-flex min-h-11 items-center gap-3 text-base font-semibold tracking-tight">
        <Image src={APP_ICON} alt="" width={36} height={36} className="h-9 w-9 rounded-[0.6rem]" priority />
        {title}
      </a>
      {storeHref ? (
        <a
          href={storeHref}
          target="_blank"
          suppressHydrationWarning
          rel={`${nofollow ? 'nofollow ' : ''}noopener noreferrer`}
          className={`${styles.button} ${styles.quiet} !h-11 !rounded-2xl !px-4 !text-sm`}
        >
          {storeLabel}
          <ExternalLink size={14} />
        </a>
      ) : null}
    </header>
  );
}

export function Heading({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-balance text-4xl font-bold leading-[1.07] tracking-[-0.032em] sm:text-5xl ${className}`}>
      {children}
    </h2>
  );
}

/** Questions as one grouped list, like the app's settings. Answers stay in the HTML. */
export function FaqList({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <div className={`${styles.glass} ${styles.faq} divide-y divide-(--line) rounded-[1.75rem] px-5 sm:px-8`}>
      {items.map((item, index) => (
        <details key={item.question} open={index === 0}>
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5">
            <h3 className="text-lg font-semibold tracking-tight">{item.question}</h3>
            <ChevronDown size={20} className="shrink-0 text-(--mint-text)" aria-hidden="true" />
          </summary>
          <p className="max-w-2xl pb-6 text-base leading-7 text-(--soft)">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing section: the break screen's calm, with one button. */
export function ClosingCta({
  title,
  text,
  storeHref,
  storeLabel = 'View in the App Store',
  nofollow = false,
  children,
}: {
  title: ReactNode;
  text: string;
  storeHref?: string;
  storeLabel?: string;
  nofollow?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`${styles.dark} relative isolate overflow-hidden bg-[#060909]`}>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(43_195_156/0.32),transparent)]"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center sm:py-36">
        <BreakArtwork className="w-40 text-(--mint)" />
        <Heading className="mt-10 sm:text-6xl">{title}</Heading>
        <p className="mt-6 max-w-xl text-lg leading-8 text-(--soft)">{text}</p>
        {storeHref ? (
          <a
            href={storeHref}
            target="_blank"
            suppressHydrationWarning
            rel={`${nofollow ? 'nofollow ' : ''}noopener noreferrer`}
            className={`${styles.button} ${styles.primary} mt-10`}
          >
            {storeLabel}
            <ExternalLink size={17} />
          </a>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}

const FOOTER_TEXT = {
  en: {
    note: 'is an app by George Valandis.',
    sitePrivacy: 'Website Privacy & Cookies',
    appPrivacy: 'App Privacy',
    terms: 'Terms',
    imprint: 'Imprint',
    imprintPath: '/imprint/',
  },
  de: {
    note: 'ist eine App von George Valandis.',
    sitePrivacy: 'Website-Datenschutz & Cookies',
    appPrivacy: 'App-Datenschutz',
    terms: 'Nutzungsbedingungen',
    imprint: 'Impressum',
    imprintPath: '/de/imprint/',
  },
};

export function AppFooter({
  app,
  locale = 'en',
  children,
}: {
  app: AppEntry;
  locale?: 'en' | 'de';
  children?: ReactNode;
}) {
  const text = FOOTER_TEXT[locale];
  const link = 'inline-flex min-h-8 items-center transition hover:text-(--ink)';
  return (
    <footer className={`${styles.light} bg-[#eef9f4]`}>
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        {children}
        <div className="mt-10 flex flex-col gap-4 border-t border-(--line) pt-8 text-sm text-(--soft) sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} George Valandis. {app.title} {text.note}
          </p>
          <nav aria-label={`${app.title} legal links`} className="flex flex-wrap gap-x-5">
            <a href={absoluteUrl(app.legal.privacyPath)} className={link}>{text.sitePrivacy}</a>
            <a href={absoluteUrl(`/apps/${app.slug}/privacy/`)} className={link}>{text.appPrivacy}</a>
            <a href={absoluteUrl(app.legal.termsPath)} className={link}>{text.terms}</a>
            <a href={absoluteUrl(text.imprintPath)} className={link}>{text.imprint}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
