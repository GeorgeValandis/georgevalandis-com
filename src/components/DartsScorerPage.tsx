import DartsScorer from '@/components/DartsScorer';
import { dartsAppStoreUrl, dartsScorerContent, dartsScorerPaths, dartsScorerUpdatedAt } from '@/content/dartsScorerPage';
import { CHECKOUTS } from '@/lib/darts';
import { absoluteUrl } from '@/lib/seo';
import { localizedPath, SiteLocale } from '@/lib/siteLocale';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const APP_PATH = '/apps/darts-scorekeeper/';
const PREVIEW_IMAGE = '/apps/darts-scorekeeper/screens/match.png';

export function dartsScorerMetadata(locale: SiteLocale): Metadata {
  const { title, description } = dartsScorerContent[locale];
  return {
    title,
    description,
    alternates: {
      canonical: dartsScorerPaths[locale],
      languages: { ...dartsScorerPaths, 'x-default': dartsScorerPaths.en },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      siteName: 'George Valandis',
      url: dartsScorerPaths[locale],
      title,
      description,
      images: [{ url: PREVIEW_IMAGE, alt: 'Darts Scorekeeper' }],
    },
    twitter: { card: 'summary', title, description, images: [PREVIEW_IMAGE] },
  };
}

export default function DartsScorerPage({ locale }: { locale: SiteLocale }) {
  const content = dartsScorerContent[locale];
  const otherLocale: SiteLocale = locale === 'de' ? 'en' : 'de';
  const pageUrl = absoluteUrl(dartsScorerPaths[locale]);
  const author = { '@type': 'Person', name: 'George Valandis', url: absoluteUrl('/') };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: content.title,
        description: content.description,
        url: pageUrl,
        inLanguage: locale,
        applicationCategory: 'SportsApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true,
        dateModified: dartsScorerUpdatedAt,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
        author,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl(localizedPath(locale)) },
          { '@type': 'ListItem', position: 2, name: 'Darts Scorekeeper', item: absoluteUrl(APP_PATH) },
          { '@type': 'ListItem', position: 3, name: content.eyebrow, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
  const footerLink = 'inline-flex min-h-11 items-center font-semibold text-slate-600 transition hover:text-slate-950';

  return (
    <main lang={locale} className="min-h-screen bg-white text-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href={APP_PATH} className="flex min-h-11 items-center gap-3 font-bold">
          <Image src="/apps/darts-scorekeeper-icon.png" alt="" width={36} height={36} className="rounded-lg" />
          Darts Scorekeeper
        </a>
        <a href={dartsScorerPaths[otherLocale]} hrefLang={otherLocale} lang={otherLocale} className={footerLink}>
          {content.otherLanguage}
        </a>
      </header>

      <div className="mx-auto max-w-5xl px-4 pb-16 pt-4 sm:px-6 sm:pt-8">
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-5xl">{content.headline}</h1>
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">{content.intro}</p>
        <div className="mt-6">
          <DartsScorer labels={content.labels} locale={locale} />
        </div>

        <section className="mt-12 flex flex-col gap-5 border-y border-slate-200 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight">{content.appHeading}</h2>
            <p className="mt-2 leading-relaxed text-slate-600">{content.appText}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-1 sm:items-center">
            <a href={dartsAppStoreUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-6 font-bold text-white transition hover:bg-slate-800">
              {content.appButton}
            </a>
            <a href={APP_PATH} className={`${footerLink} justify-center`}>
              {content.appDetails}
            </a>
          </div>
        </section>

        {content.sections.map((section) => (
          <section key={section.heading} className="mt-12 max-w-2xl">
            <h2 className="text-balance text-2xl font-bold tracking-tight">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-slate-700">{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            ) : null}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-balance text-2xl font-bold tracking-tight">{content.tableHeading}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">{content.tableIntro}</p>
          <dl className="mt-5 columns-2 gap-x-8 sm:columns-3 lg:columns-4">
            {CHECKOUTS.map(({ score, route }) => (
              <div key={score} className="flex break-inside-avoid gap-3 border-b border-slate-200 py-1.5 text-sm">
                <dt className="w-8 shrink-0 font-bold tabular-nums">{score}</dt>
                <dd className="text-slate-700">{route}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight">{content.faqHeading}</h2>
          {content.faq.map((item) => (
            <div key={item.question} className="mt-5">
              <h3 className="font-bold">{item.question}</h3>
              <p className="mt-1 leading-relaxed text-slate-700">{item.answer}</p>
            </div>
          ))}
        </section>

        <footer className="mt-14 flex flex-wrap items-center gap-x-5 border-t border-slate-200 pt-5 text-sm">
          <Link href="/apps/" className={footerLink}>{content.apps}</Link>
          <a href={localizedPath(locale, '/imprint/')} className={footerLink}>{content.imprint}</a>
          <a href={localizedPath(locale, '/privacy-statement/')} className={footerLink}>{content.privacy}</a>
        </footer>
      </div>
    </main>
  );
}
