import { formatDate, guideJsonLd, keepTogether, renderInline, storeHref } from '@/components/GlanceAwayGuidePage';
import AppPicker from '@/components/glanceaway-app/AppPicker';
import CompareTable from '@/components/glanceaway-app/CompareTable';
import styles from '@/components/glanceaway-app/app.module.css';
import { AppFooter, AppHeader, ClosingCta, FaqList, Heading } from '@/components/glanceaway-app/ui';
import { AppEntry } from '@/content/apps';
import { glanceAwayMacPath } from '@/content/glanceawayMacPage';
import { GlanceAwayGuide, glanceAwayGuidePath, glanceAwayGuides } from '@/content/glanceawayGuides';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const textLink = 'font-semibold text-(--mint-text) underline underline-offset-4';

/** App comparison in GlanceAway's own look: light home screen on top, graphite table below. */
export default function GlanceAwayComparePage({ app, guide }: { app: AppEntry; guide: GlanceAwayGuide }) {
  const table = guide.featureTable;
  const related = glanceAwayGuides.filter((item) => item.slug !== guide.slug);
  const picks = (guide.picks ?? []).map((pick) => {
    const cells = table?.rows.find((row) => row.name === pick.app)?.cells ?? [];
    const fact = (label: string, column: string) => ({ label, value: cells[table?.columns.indexOf(column) ?? -1] ?? '' });
    return { ...pick, facts: [fact('Price', 'Price'), fact('Calls', 'During calls'), fact('Needs', 'Needs')] };
  });

  return (
    <main lang="en" className={`${styles.root} min-h-screen bg-[#eef9f4]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(app, guide)) }} />

      <section className={`${styles.light} ${styles.sky} !bg-[linear-gradient(#eef9f4,#cbe8df_22rem)]`}>
        <span aria-hidden="true" className={`${styles.cloud} -left-32 top-28`} />
        <span aria-hidden="true" className={`${styles.cloud} -right-20 top-16`} />
        <AppHeader title={app.title} href={`/apps/${app.slug}/`} storeHref={storeHref(guide, 'nav')} nofollow />
        <div className="mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-28">
          <div className="grid items-center gap-8 pb-12 pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pb-16 lg:pt-16">
            <div>
              <h1 className="ga-rise text-balance text-[2.75rem] font-bold leading-[1.03] tracking-[-0.038em] sm:text-6xl lg:text-[4.25rem]">
                {keepTogether(guide.headline)}
              </h1>
              <p className="ga-rise mt-6 max-w-2xl text-pretty text-lg leading-8 text-(--soft) [animation-delay:80ms]">
                {renderInline(guide.intro, textLink)}
              </p>
              <p className="mt-5 text-sm text-(--soft)">By George Valandis · Updated {formatDate(guide.updatedAt)}</p>
            </div>
            <Image
              src="/apps/glanceaway/art/lookaway.webp"
              alt="Drawing from the GlanceAway app: a person with a mug looking out of the window."
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 1024px) 36rem, 90vw"
              className="h-auto w-full"
            />
          </div>
          {guide.picksTitle ? <AppPicker title={guide.picksTitle} picks={picks} /> : null}
        </div>
      </section>

      {table ? (
        <section id={table.id} className={`${styles.dark} bg-[linear-gradient(#1e2326,#15191a)]`}>
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <Heading className="max-w-[16ch]">{table.title}</Heading>
            <p className="mb-10 mt-5 text-lg text-(--soft) lg:mb-14">{table.intro}</p>
            <CompareTable table={table} />
          </div>
        </section>
      ) : null}

      <section className={`${styles.light} bg-[#eef9f4]`}>
        <div className="mx-auto grid max-w-7xl gap-24 px-6 py-24 sm:py-32 lg:gap-32 lg:px-8">
          {guide.sections.map((section) => (
            <div key={section.heading} className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20">
              <Heading className="!text-3xl sm:!text-4xl">{keepTogether(section.heading)}</Heading>
              <div className="max-w-2xl">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mb-5 text-lg leading-8 text-(--soft) last:mb-0">
                    {renderInline(paragraph, textLink)}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="grid gap-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="grid grid-cols-[1.75rem_1fr] gap-4 text-lg leading-7 text-(--soft)">
                        <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-(--mint) text-[#04231b]">
                          <Check size={15} strokeWidth={3} />
                        </span>
                        <span>{renderInline(bullet, textLink)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          ))}

          {guide.comparison ? (
            <div>
              <Heading>{guide.comparisonTitle}</Heading>
              <p className="mt-5 text-lg text-(--soft)">{guide.comparisonIntro}</p>
              <ul className="mt-10 divide-y divide-(--line) overflow-hidden rounded-[2rem] bg-white">
                {guide.comparison.map((row) => (
                  <li
                    key={row.name}
                    className={`grid gap-x-10 gap-y-3 px-6 py-7 sm:px-9 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_auto] lg:items-center ${
                      row.ours ? 'bg-(--tint)' : ''
                    }`}
                  >
                    <div>
                      <h3 className="text-xl font-bold tracking-tight">{row.name}</h3>
                      <p className="mt-1 text-sm leading-5 text-(--soft)">{row.platforms}</p>
                    </div>
                    <div>
                      <p className="font-semibold">{row.bestFor}</p>
                      <p className="mt-1 text-base leading-7 text-(--soft)">{renderInline(row.note, textLink)}</p>
                      <p className="mt-1 text-sm leading-6">{row.price}</p>
                    </div>
                    <a
                      href={row.ours ? storeHref(guide, 'compare') : row.url}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--mint-text) lg:justify-end"
                    >
                      {row.ours ? 'App Store' : row.urlLabel}
                      <ExternalLink size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <ClosingCta title={guide.cta.title} text={guide.cta.text} storeHref={storeHref(guide, 'cta')} nofollow>
        <a href={glanceAwayMacPath} className="inline-flex min-h-11 items-center gap-2 font-semibold text-(--mint-text)">
          GlanceAway for Mac
          <ArrowRight size={16} />
        </a>
      </ClosingCta>

      <section className={`${styles.light} bg-[#d6f0e6]`}>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <Heading>Frequently asked questions</Heading>
          <FaqList items={guide.faq.map((item) => ({ question: item.question, answer: renderInline(item.answer, textLink) }))} />
        </div>
      </section>

      <AppFooter app={app}>
        <div className="grid gap-10 lg:grid-cols-2">
          <nav aria-label="More GlanceAway guides">
            <h2 className="text-lg font-bold">Keep reading</h2>
            <ul className="mt-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <a href={glanceAwayGuidePath(item.slug)} className="inline-flex min-h-11 items-center font-semibold text-(--mint-text)">
                    {item.title}
                  </a>
                </li>
              ))}
              <li>
                <a href={`/apps/${app.slug}/`} className="inline-flex min-h-11 items-center font-semibold text-(--mint-text)">
                  GlanceAway: eye break timer for iPhone and Mac
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="text-lg font-bold">Sources</h2>
            <ul className="mt-3 grid gap-1">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-(--soft) underline underline-offset-4">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppFooter>
    </main>
  );
}
