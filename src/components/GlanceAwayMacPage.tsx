import MacHero from '@/components/glanceaway-app/MacHero';
import styles from '@/components/glanceaway-app/app.module.css';
import { AppFooter, AppHeader, ClosingCta, FaqList, Heading } from '@/components/glanceaway-app/ui';
import { AppEntry } from '@/content/apps';
import { glanceAwayGuidePath, glanceAwayGuides } from '@/content/glanceawayGuides';
import { glanceAwayMacPage as content, glanceAwayMacPath } from '@/content/glanceawayMacPage';
import { absoluteUrl } from '@/lib/seo';
import { ArrowRight, Check, Droplet, Eye, Footprints, Minus, Wind } from 'lucide-react';
import Image from 'next/image';

type GlanceAwayMacPageProps = {
  app: AppEntry;
};

const KIND_ICONS = { look: Eye, move: Footprints, drink: Droplet, breathe: Wind } as const;

function macJsonLd(app: AppEntry) {
  const pageUrl = absoluteUrl(glanceAwayMacPath);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        name: `${content.appStoreName} - ${content.eyebrow}`,
        description: content.intro,
        url: pageUrl,
        inLanguage: 'en',
        isPartOf: {
          '@type': 'WebSite',
          name: 'George Valandis',
          url: absoluteUrl('/'),
        },
        breadcrumb: { '@id': `${pageUrl}#breadcrumbs` },
        mainEntity: { '@id': `${pageUrl}#software` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: absoluteUrl('/apps/') },
          { '@type': 'ListItem', position: 3, name: app.title, item: absoluteUrl(`/apps/${app.slug}/`) },
          { '@type': 'ListItem', position: 4, name: 'Mac', item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: content.appStoreName,
        alternateName: app.title,
        applicationCategory: 'HealthApplication',
        applicationSubCategory: content.primaryKeyword,
        operatingSystem: 'macOS',
        description: content.intro,
        url: pageUrl,
        downloadUrl: app.appStoreLink,
        installUrl: app.appStoreLink,
        sameAs: app.appStoreLink ? [app.appStoreLink] : undefined,
        image: absoluteUrl(app.logo),
        screenshot: content.screenshots.map((screenshot) => absoluteUrl(screenshot.src)),
        featureList: content.highlights,
        keywords: [content.primaryKeyword, ...content.secondaryKeywords],
        ...(app.appStoreLink
          ? {
              offers: {
                '@type': 'Offer',
                price: 0,
                priceCurrency: 'USD',
                url: app.appStoreLink,
                availability: 'https://schema.org/InStock',
              },
            }
          : {}),
        publisher: { '@type': 'Person', name: 'George Valandis', url: absoluteUrl('/') },
        author: { '@type': 'Person', name: 'George Valandis', url: absoluteUrl('/') },
      },
    ],
  };
}

export default function GlanceAwayMacPage({ app }: GlanceAwayMacPageProps) {
  const appStoreLink = app.appStoreLink;
  const shot = (name: string) => content.screenshots.find((item) => item.src.endsWith(`/${name}.webp`))!;
  const menubar = shot('menubar');
  const statistics = shot('statistics');
  const [menuFeature, breakFeature, statsFeature] = content.features;
  const [goodFit, otherFit] = content.fit;

  return (
    <main lang="en" className={`${styles.root} min-h-screen bg-[#15191a]`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(macJsonLd(app)) }}
      />

      <MacHero
        header={<AppHeader title={app.title} href={`/apps/${app.slug}/`} storeHref={appStoreLink} />}
        headline={content.headline}
        intro={content.intro}
        availability={content.availability}
        storeHref={appStoreLink}
        storeLabel={content.primaryCta}
      />

      <section className={`${styles.light} bg-[#cbe8df]`}>
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <Heading className="max-w-[18ch]">{content.workflowTitle}</Heading>
          <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
            {content.workflow.map((step) => (
              <li key={step.title}>
                {/* The app's own drawings share this section's mint, so they need no frame. */}
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  loading="lazy"
                  sizes="(min-width: 768px) 30vw, 90vw"
                  className="aspect-[4/3] w-full object-contain object-bottom"
                />
                <h3 className="mt-7 text-2xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-lg leading-8 text-(--soft)">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.dark} overflow-hidden bg-[#191d1f]`}>
        <div className="mx-auto grid max-w-7xl gap-24 px-6 py-24 sm:py-32 lg:gap-36 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Heading>{menuFeature.title}</Heading>
              <p className="mt-6 max-w-xl text-lg leading-8 text-(--soft)">{menuFeature.description}</p>
            </div>
            {/* The capture has desktop around the panel; the frame crops to the panel itself. */}
            <div className="relative mx-auto aspect-[1410/1880] w-full max-w-[26rem] overflow-hidden rounded-[1.5rem] shadow-[0_0_8rem_rgb(43_195_156/0.2)]">
              <Image
                src={menubar.src}
                alt={menubar.alt}
                width={menubar.width}
                height={menubar.height}
                loading="lazy"
                sizes="30rem"
                className="absolute left-[-6.8%] top-[-5.2%] h-auto w-[113.6%] max-w-none"
              />
            </div>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="lg:order-2">
              <Heading>{breakFeature.title}</Heading>
              <p className="mt-6 max-w-xl text-lg leading-8 text-(--soft)">{breakFeature.description}</p>
            </div>
            <ul className={`${styles.glass} divide-y divide-(--line) rounded-[1.75rem] px-6`}>
              {content.breakKinds.map((kind) => {
                const Icon = KIND_ICONS[kind.id];
                return (
                  <li key={kind.id} className="flex items-center gap-5 py-5">
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[#0b1312]"
                      style={{ backgroundColor: `var(--${kind.id})` }}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{kind.title}</h3>
                      <p className="mt-0.5 text-base leading-6 text-(--soft)">{kind.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <Heading>{statsFeature.title}</Heading>
              <p className="mt-6 max-w-xl text-lg leading-8 text-(--soft)">{statsFeature.description}</p>
            </div>
            <Image
              src="/apps/glanceaway/art/statistics.webp"
              alt={statistics.alt}
              width={1496}
              height={1324}
              loading="lazy"
              sizes="(min-width: 1024px) 45rem, calc(100vw - 3rem)"
              className="block h-auto w-full rounded-[1.4rem]"
            />
          </div>
        </div>
      </section>

      <section className={`${styles.light} ${styles.sky}`}>
        <span aria-hidden="true" className={`${styles.cloud} -left-24 top-24`} />
        <span aria-hidden="true" className={`${styles.cloud} -right-32 top-[45%]`} />
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <Heading>{content.fitTitle}</Heading>
          <div className={`${styles.glass} mt-12 grid rounded-[2rem] md:grid-cols-2`}>
            {[goodFit, otherFit].map((group, groupIndex) => (
              <div
                key={group.title}
                className={`p-7 sm:p-10 ${groupIndex ? 'border-t border-(--line) md:border-l md:border-t-0' : ''}`}
              >
                <h3 className="text-2xl font-bold tracking-tight">{group.title}</h3>
                <ul className="mt-6 grid gap-5">
                  {group.points.map((point) => (
                    <li key={point} className="grid grid-cols-[1.75rem_1fr] gap-3 text-lg leading-7 text-(--soft)">
                      <span
                        aria-hidden="true"
                        className={`grid h-7 w-7 place-items-center rounded-full ${
                          groupIndex ? 'border border-(--soft)/40' : 'bg-(--mint) text-[#04231b]'
                        }`}
                      >
                        {groupIndex ? <Minus size={14} /> : <Check size={15} strokeWidth={3} />}
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href={content.compareHref} className={`${styles.button} ${styles.quiet} mt-6 !h-auto min-h-14 !py-4`}>
            {content.compareText}
            <ArrowRight size={17} className="shrink-0" />
          </a>

          <div className="mt-28 grid gap-10 lg:mt-36 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20">
            <Heading>Before you install</Heading>
            <FaqList items={content.faq} />
          </div>

          <div className="mt-24 grid gap-5 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20">
            <h2 className="text-2xl font-bold tracking-tight">{content.privacyTitle}</h2>
            <div>
              <p className="max-w-2xl text-base leading-7 text-(--soft)">{content.privacyDescription}</p>
              <a
                href={absoluteUrl(`/apps/${app.slug}/privacy/`)}
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-(--mint-text) underline underline-offset-4"
              >
                App Privacy
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta title="Your next break is 20 minutes away." text={content.finalCtaDescription} storeHref={appStoreLink}>
        <a href={`/apps/${app.slug}/`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-(--mint-text)">
          GlanceAway for iPhone
          <ArrowRight size={16} />
        </a>
      </ClosingCta>

      <AppFooter app={app}>
        <nav aria-label="GlanceAway guides" className="flex flex-wrap gap-x-8 gap-y-1">
          {glanceAwayGuides.map((guide) => (
            <a
              key={guide.slug}
              href={glanceAwayGuidePath(guide.slug)}
              className="inline-flex min-h-11 items-center font-semibold text-(--mint-text)"
            >
              {guide.title}
            </a>
          ))}
        </nav>
      </AppFooter>
      <script src="/apps/glanceaway/campaign.js" data-campaign="mac_landing" data-source-prefix="mac" defer />
    </main>
  );
}
