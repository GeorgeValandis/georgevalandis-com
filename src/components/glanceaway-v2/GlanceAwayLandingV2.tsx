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

/** Three product moments, each with the one thing it answers. */
const MOMENTS = [
  {
    src: "/apps/glanceaway/screens/ios-home-running.webp",
    alt: "GlanceAway on iPhone counting down to the next eye break, with today's breaks below the timer.",
    title: "Set it, get back to work.",
  },
  {
    src: "/apps/glanceaway/screens/ios-settings.webp",
    alt: "GlanceAway settings on iPhone for the screen interval, break duration and stand-up reminders.",
    title: "Choose your own rhythm.",
  },
  {
    src: "/apps/glanceaway/screens/ios-stats.webp",
    alt: "GlanceAway statistics on iPhone with breaks taken, minutes of eye rest, streak and daily breaks.",
    title: "See the breaks you took.",
  },
] as const;

function StoreLink({
  href,
  label = "Download on the App Store",
  dark = false,
}: {
  href: string;
  label?: string;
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
}: {
  app: AppEntry;
  content: AppLandingPageContent;
  /** Overrides the default store campaign, e.g. to keep preview clicks out of live stats. */
  campaign?: string;
}) {
  const storeLink = app.appStoreLink ?? "/apps/glanceaway/download/";

  return (
    <main lang="en" className="ga2 min-h-screen bg-[#f6f4ef] text-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appJsonLd(app, content)),
        }}
      />

      <V2Hero
        appTitle={app.title}
        appLogo={app.logo}
        headline={content.headline}
        intro="Every 20 minutes, GlanceAway asks you to look 20 feet away for 20 seconds. A calm full-screen break, then back to work."
        fact="3 free breaks a day · No account"
        storeHref={storeLink}
      />

      <V2BreakControl />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-8">
        <div>
          <h2 className={`${headingClass} max-w-[14ch]`}>
            On your Mac, from the menu bar.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Start, pause or check the next break from the menu bar, without
            opening a window.
          </p>
          <a href={glanceAwayMacPath} className={`${linkClass} mt-8 text-base`}>
            GlanceAway for Mac
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(2,12,18,0.16)]">
          <Image
            src="/apps/glanceaway/mac/island.webp"
            alt="GlanceAway on Mac: the timer panel opened from the menu bar, counting down to the next break."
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
            Your rhythm, your progress.
          </h2>
        </div>
        {/* Phones: one large screen at a time with the next one peeking in. Desktop: all three. */}
        <ul className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-6 px-6 pb-4 [scrollbar-width:none] lg:mx-auto lg:mt-20 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-12 lg:overflow-visible lg:px-8 [&::-webkit-scrollbar]:hidden">
          {MOMENTS.map((moment) => (
            <li
              key={moment.src}
              className="w-[72%] max-w-[18rem] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <V2Device
                src={moment.src}
                alt={moment.alt}
                sizes="(min-width: 1024px) 18rem, 72vw"
                className="lg:mx-auto lg:max-w-[16.5rem]"
              />
              <h3 className="mt-6 text-xl font-semibold tracking-tight lg:text-center">
                {moment.title}
              </h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <h2 className={`${headingClass} max-w-[13ch]`}>
          Three breaks a day, free.
        </h2>
        <div>
          <p className="text-lg leading-8 text-slate-600">
            Unlimited breaks for{" "}
            <span className="font-semibold text-slate-950">$9.99 a year</span>{" "}
            or <span className="font-semibold text-slate-950">$24.99 once</span>
            .
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            No account. Settings, history and statistics stay on your device.{" "}
            <a href={`/apps/${app.slug}/privacy/`} className={linkClass}>
              App Privacy
            </a>
          </p>
          <div className="mt-10">
            <StoreLink href={storeLink} dark />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 sm:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <h2 className={`${headingClass} max-w-[12ch]`}>
          Questions before you install.
        </h2>
        <V2Faq items={content.faq} />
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
            {keepTogether("Your next eye break is 20 minutes away.")}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
            GlanceAway for iPhone and Mac. Free with 3 breaks a day.
          </p>
          <div className="mt-10">
            <StoreLink href={storeLink} />
          </div>
        </div>
      </section>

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

      <GlanceAwayFooter app={app} />
      <script
        src="/apps/glanceaway/campaign.js"
        data-source-prefix="landing"
        data-campaign={campaign}
        defer
      />
    </main>
  );
}
