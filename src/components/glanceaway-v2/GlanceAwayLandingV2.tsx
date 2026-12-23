import { appJsonLd } from "@/components/AppLandingPage";
import GlanceAwayHorizon from "@/components/GlanceAwayHorizon";
import {
  GlanceAwayFooter,
  keepTogether,
} from "@/components/GlanceAwayGuidePage";
import V2BreakControl from "@/components/glanceaway-v2/V2BreakControl";
import V2Device from "@/components/glanceaway-v2/V2Device";
import V2Faq from "@/components/glanceaway-v2/V2Faq";
import V2Hero from "@/components/glanceaway-v2/V2Hero";
import type { AppLandingPageContent } from "@/content/appLandingPages";
import {
  getGlanceAwayLandingCopy,
  glanceAwayLanguageRedirectScript,
  glanceAwayLandingPath,
  isRtlLocale,
  type GlanceAwayLocale,
} from "@/content/glanceawayLanding";
import { AppEntry } from "@/content/apps";
import { glanceAwayMacPath } from "@/content/glanceawayMacPage";
import {
  glanceAwayGuidePath,
  glanceAwayGuides,
} from "@/content/glanceawayGuides";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const linkClass =
  "group inline-flex cursor-pointer items-center gap-2 font-semibold text-slate-950 underline decoration-slate-300 underline-offset-[6px] transition hover:decoration-slate-950 active:opacity-60";

const headingClass =
  "text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl";

/** Three product moments, each with the one thing it answers; titles and alt texts come from the copy. */
const MOMENT_SCREENS = [
  "/apps/glanceaway/screens/ios-home-running.webp",
  "/apps/glanceaway/screens/ios-settings.webp",
  "/apps/glanceaway/screens/ios-stats.webp",
] as const;

/** Renders **bold** runs, used for the prices. */
function withBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="font-semibold text-slate-950">
        {part}
      </span>
    ) : (
      part
    )
  );
}

function StoreLink({
  href,
  label,
  dark = false,
}: {
  href: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      suppressHydrationWarning
      rel="nofollow noopener noreferrer"
      className={`inline-flex h-14 cursor-pointer items-center rounded-full px-7 text-sm font-bold transition hover:-translate-y-px active:translate-y-0 active:scale-[0.97] ${
        dark
          ? "bg-slate-950 text-white hover:bg-slate-800"
          : "bg-white text-slate-950 shadow-[0_18px_40px_rgba(0,0,0,0.35)] hover:bg-white/90"
      }`}
    >
      {label}
    </a>
  );
}

/** Second design of the GlanceAway product page, built along impeccable and taste-skill rules. */
export default function GlanceAwayLandingV2({
  app,
  content,
  campaign,
  locale = "en",
}: {
  app: AppEntry;
  content: AppLandingPageContent;
  /** Overrides the default store campaign, e.g. to keep preview clicks out of live stats. */
  campaign?: string;
  locale?: GlanceAwayLocale;
}) {
  const storeLink = app.appStoreLink ?? "/apps/glanceaway/download/";
  const copy = getGlanceAwayLandingCopy(locale);
  const isEnglish = locale === "en";
  const lang = locale === "en" ? "en" : locale.replace("zh-hans", "zh-Hans").replace("zh-hant", "zh-Hant");

  return (
    <main
      lang={lang}
      dir={isRtlLocale(locale) ? "rtl" : "ltr"}
      className="ga2 min-h-screen bg-[#f6f4ef] text-slate-950">
      {isEnglish ? (
        <script dangerouslySetInnerHTML={{ __html: glanceAwayLanguageRedirectScript() }} />
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            isEnglish
              ? appJsonLd(app, content)
              : appJsonLd(
                  app,
                  {
                    ...content,
                    metaTitle: copy.metaTitle,
                    metaDescription: copy.metaDescription,
                    intro: copy.hero.intro,
                    highlights: copy.moments.items.map((item) => item.title),
                  },
                  { path: glanceAwayLandingPath(locale), inLanguage: lang }
                )
          ),
        }}
      />

      <V2Hero
        appTitle={app.title}
        appLogo={app.logo}
        copy={copy.hero}
        locale={locale}
        languageLabel={copy.languageLabel}
        productPath={glanceAwayLandingPath(locale)}
        storeHref={storeLink}
      />

      <V2BreakControl copy={copy.control} />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
        <div>
          <h2 className={`${headingClass} max-w-[14ch]`}>
            {copy.mac.title}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            {copy.mac.body}
          </p>
          <a href={glanceAwayMacPath} className={`${linkClass} mt-8 text-base`}>
            {copy.mac.link}
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(2,12,18,0.16)]">
          <Image
            src="/apps/glanceaway/mac/island.webp"
            alt={copy.mac.imageAlt}
            width={1600}
            height={1209}
            loading="lazy"
            sizes="(min-width: 1024px) 720px, calc(100vw - 3rem)"
            className="block h-auto w-full"
          />
        </div>
      </section>

      <section id="screens" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className={`${headingClass} max-w-[16ch]`}>
            {copy.moments.title}
          </h2>
        </div>
        {/* Phones: one large screen at a time with the next one peeking in. Desktop: all three. */}
        <ul className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-4 [scrollbar-width:none] lg:mx-auto lg:mt-20 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-12 lg:overflow-visible lg:px-8 [&::-webkit-scrollbar]:hidden">
          {MOMENT_SCREENS.map((src, index) => (
            <li
              key={src}
              className="w-[72%] max-w-[18rem] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <V2Device
                src={src}
                alt={copy.moments.items[index].alt}
                sizes="(min-width: 1024px) 18rem, 72vw"
                className="lg:mx-auto lg:max-w-[16.5rem]"
              />
              <h3 className="mt-6 text-xl font-semibold tracking-tight lg:text-center">
                {copy.moments.items[index].title}
              </h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <h2 className={`${headingClass} max-w-[13ch]`}>
          {copy.pricing.title}
        </h2>
        <div>
          <p className="text-lg leading-8 text-slate-600">
            {withBold(copy.pricing.price)}
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {copy.pricing.privacy}{" "}
            <a href={`/apps/${app.slug}/privacy/`} className={linkClass}>
              {copy.pricing.privacyLink}
            </a>
          </p>
          <div className="mt-10">
            <StoreLink href={storeLink} label={copy.hero.storeCta} dark />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 sm:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <h2 className={`${headingClass} max-w-[12ch]`}>
          {copy.faqTitle}
        </h2>
        <V2Faq items={copy.faq} />
      </section>

      <section className="ga2-dark relative isolate overflow-hidden bg-[#06131c] text-white">
        <GlanceAwayHorizon bright className="-z-10" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#06131c] via-[#06131c]/80 to-[#06131c]/25"
        />
        <div className="mx-auto flex min-h-[80svh] max-w-7xl flex-col items-center justify-center px-6 py-28 text-center lg:px-8">
          <Image
            src={app.logo}
            alt=""
            width={88}
            height={88}
            className="h-[5.5rem] w-[5.5rem] rounded-[1.4rem] shadow-2xl"
          />
          <h2 className="mt-10 max-w-[18ch] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            {keepTogether(copy.final.title)}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
            {copy.final.body}
          </p>
          <div className="mt-10">
            <StoreLink href={storeLink} label={copy.hero.storeCta} />
          </div>
        </div>
      </section>

      {/* The guides exist in English only. */}
      {isEnglish ? (
      <nav
        aria-label="GlanceAway guides"
        className="mx-auto max-w-7xl px-6 pt-16 lg:px-8"
      >
        <h2 className="text-sm font-semibold text-slate-500">Guides</h2>
        <ul className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
          {glanceAwayGuides.map((guide) => (
            <li key={guide.slug}>
              <a
                href={glanceAwayGuidePath(guide.slug)}
                className="cursor-pointer text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-slate-950 hover:decoration-slate-950 active:opacity-60"
              >
                {guide.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      ) : null}

      <GlanceAwayFooter app={app} labels={copy.footer} />
      <script
        src="/apps/glanceaway/campaign.js"
        data-source-prefix="landing"
        data-campaign={campaign}
        defer
      />
    </main>
  );
}
