import EyeBreakTimer from '@/components/EyeBreakTimer';
import { formatDate, guideJsonLd, keepTogether, renderInline, storeHref } from '@/components/GlanceAwayGuidePage';
import GlanceAwayHorizon from '@/components/GlanceAwayHorizon';
import styles from '@/components/glanceaway-app/app.module.css';
import timer from '@/components/glanceaway-app/timer.module.css';
import { AppFooter, AppHeader, ClosingCta, FaqList, Heading } from '@/components/glanceaway-app/ui';
import { AppEntry } from '@/content/apps';
import { glanceAwayMacPath } from '@/content/glanceawayMacPage';
import { GlanceAwayGuide, glanceAwayGuidePath, glanceAwayGuides } from '@/content/glanceawayGuides';
import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const TEXT = {
  en: {
    nav: 'Get the app',
    byline: (date: string) => `By George Valandis · Updated ${date}`,
    store: 'View in the App Store',
    mac: 'GlanceAway for Mac',
    faq: 'Frequently asked questions',
    related: 'More GlanceAway guides',
    keepReading: 'Keep reading',
    appLink: 'GlanceAway: eye break timer for iPhone and Mac',
    sources: 'Sources',
    overlay: 'GlanceAway full-screen break on Mac asking you to look at the farthest thing you can see.',
    drawings: ['a person working on a laptop at a desk', 'a person with a mug looking out of the window', 'a person stretching next to a window'],
    drawingFrom: 'Drawing from the GlanceAway app:',
  },
  de: {
    nav: 'App laden',
    byline: (date: string) => `Von George Valandis · Aktualisiert am ${date}`,
    store: 'Im App Store ansehen',
    mac: 'GlanceAway für den Mac',
    faq: 'Häufige Fragen',
    related: 'Weitere GlanceAway-Ratgeber',
    keepReading: 'Weiterlesen (auf Englisch)',
    appLink: 'GlanceAway: Augenpausen-Timer für iPhone und Mac',
    sources: 'Quellen',
    overlay: 'Vollbild-Pause von GlanceAway auf dem Mac mit der Bitte, in die Ferne zu schauen.',
    drawings: ['eine Person arbeitet am Laptop', 'eine Person mit Tasse schaut aus dem Fenster', 'eine Person streckt sich neben einem Fenster'],
    drawingFrom: 'Zeichnung aus der App GlanceAway:',
  },
};

const DRAWINGS = [
  { src: '/apps/glanceaway/art/desk.webp', width: 1536, height: 1293 },
  { src: '/apps/glanceaway/art/lookaway.webp', width: 1536, height: 1024 },
  { src: '/apps/glanceaway/art/standup.webp', width: 1536, height: 1144 },
];

const textLink = 'font-semibold text-(--mint-text) underline underline-offset-4';
const listLink = 'inline-flex min-h-11 items-center font-semibold text-(--mint-text)';

/** The free 20-20-20 timer in GlanceAway's own look; English and German share this page. */
export default function GlanceAwayTimerPage({ app, guide }: { app: AppEntry; guide: GlanceAwayGuide }) {
  const locale = guide.locale ?? 'en';
  const text = TEXT[locale];
  const related = glanceAwayGuides.filter(
    (item) => item.slug !== guide.slug && glanceAwayGuidePath(item.slug) !== guide.alternatePath
  );
  const howTo = guide.sections.find((section) => section.howTo);
  const tips = guide.sections.find((section) => section.bullets);
  const reading = guide.sections.filter((section) => section !== howTo && section !== tips);
  // The last text section explains what a browser tab cannot do; it gets the app's break screen.
  const appSection = reading.pop();

  return (
    <main lang={locale} className={`${styles.root} min-h-screen bg-[#15191a]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(app, guide)) }} />

      <section className={`${styles.dark} ${styles.hero}`}>
        <AppHeader title={app.title} href={`/apps/${app.slug}/`} storeHref={storeHref(guide, 'nav')} storeLabel={text.nav} nofollow />
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-7 px-4 pb-20 pt-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:px-8 lg:pb-28 lg:pt-6">
          <h1 className="text-balance px-2 text-[2.1rem] font-bold leading-[1.06] tracking-[-0.035em] sm:px-0 sm:text-5xl lg:self-end lg:text-[3.6rem]">
            {keepTogether(guide.headline)}
          </h1>
          <div className={`${timer.stage} lg:col-start-2 lg:row-span-2 lg:row-start-1`}>
            <GlanceAwayHorizon className="-z-10" />
            <EyeBreakTimer storeHref={storeHref(guide, 'timer')} locale={locale} />
          </div>
          <div className="px-2 sm:px-0 lg:self-start">
            <p className="max-w-xl text-pretty text-lg leading-8 text-(--soft)">{renderInline(guide.intro, textLink)}</p>
            <p className="mt-5 text-sm text-(--soft)">{text.byline(formatDate(guide.updatedAt, locale))}</p>
          </div>
        </div>
      </section>

      {howTo?.steps ? (
        <section className={`${styles.light} bg-[#cbe8df]`}>
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <Heading className="max-w-[20ch]">{keepTogether(howTo.heading)}</Heading>
            <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-10">
              {howTo.steps.map((step, index) => (
                <li key={step.title}>
                  <Image
                    {...DRAWINGS[index]}
                    alt={`${text.drawingFrom} ${text.drawings[index]}.`}
                    loading="lazy"
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="aspect-[4/3] w-full object-contain object-bottom"
                  />
                  <h3 className="mt-7 text-2xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-lg leading-8 text-(--soft)">{renderInline(step.text, textLink)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <section className={`${styles.light} ${styles.sky}`}>
        <div className="mx-auto grid max-w-7xl gap-20 px-6 py-24 sm:py-32 lg:gap-28 lg:px-8">
          {reading.map((section) => (
            <div key={section.heading} className="grid gap-7 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] lg:gap-20">
              <Heading>{keepTogether(section.heading)}</Heading>
              <div className="grid gap-5 text-lg leading-8 text-(--soft)">
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{renderInline(paragraph, textLink)}</p>)}
              </div>
            </div>
          ))}
          {tips?.bullets ? (
            <div className="grid gap-9 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] lg:gap-20">
              <Heading>{tips.heading}</Heading>
              <ul className={`${styles.glass} divide-y divide-(--line) rounded-[1.75rem] px-6`}>
                {tips.bullets.map((tip) => (
                  <li key={tip} className="flex gap-4 py-5 text-lg leading-7">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-(--mint) text-[#04231b]">
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {renderInline(tip, textLink)}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {appSection ? (
        <section className={`${styles.dark} bg-[#191d1f]`}>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <div>
              <Heading>{appSection.heading}</Heading>
              <div className="mt-7 grid gap-5 text-lg leading-8 text-(--soft)">
                {appSection.paragraphs?.map((paragraph) => <p key={paragraph}>{renderInline(paragraph, textLink)}</p>)}
              </div>
              <a
                href={storeHref(guide, 'mid')}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className={`${styles.button} ${styles.quiet} mt-9`}
              >
                {text.store}
                <ExternalLink size={16} />
              </a>
            </div>
            <Image
              src="/apps/glanceaway/mac/overlay.webp"
              alt={text.overlay}
              width={1600}
              height={1002}
              loading="lazy"
              sizes="(min-width: 1024px) 38rem, calc(100vw - 3rem)"
              className="block h-auto w-full rounded-[1.4rem] border border-white/10"
            />
          </div>
        </section>
      ) : null}

      <section className={`${styles.light} bg-[#d6f0e6]`}>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
          <Heading>{text.faq}</Heading>
          <FaqList items={guide.faq.map((item) => ({ question: item.question, answer: renderInline(item.answer, textLink) }))} />
        </div>
      </section>

      <ClosingCta title={guide.cta.title} text={guide.cta.text} storeHref={storeHref(guide, 'cta')} storeLabel={text.store} nofollow>
        <a href={glanceAwayMacPath} className="inline-flex min-h-11 items-center gap-2 font-semibold text-(--mint-text)">
          {text.mac}
          <ArrowRight size={16} />
        </a>
      </ClosingCta>

      <AppFooter app={app} locale={locale}>
        <div className="grid gap-10 lg:grid-cols-2">
          <nav aria-label={text.related}>
            <h2 className="text-lg font-bold">{text.keepReading}</h2>
            <ul className="mt-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <a href={glanceAwayGuidePath(item.slug)} className={listLink}>
                    {item.title}
                  </a>
                </li>
              ))}
              <li>
                <a href={`/apps/${app.slug}/`} className={listLink}>
                  {text.appLink}
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className="text-lg font-bold">{text.sources}</h2>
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
