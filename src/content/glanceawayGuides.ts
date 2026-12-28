/**
 * Search-intent guide pages for GlanceAway under /apps/glanceaway/{slug}/.
 * Each page answers one Google question and points to the App Store through the download redirect
 * (campaign token per page, position per link). Copy supports inline links as [text](url).
 * Keyword map and measurement: LookAway repo docs/seo-landingpage-2026-11-20.md.
 */

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  /** A command shown as a copyable code block, between paragraphs and bullets. */
  code?: string;
  bullets?: string[];
  steps?: { title: string; text: string }[];
  /** Emit this section's steps as HowTo structured data. */
  howTo?: boolean;
  /** Visual option cards with an effort meter (1 = set once, 3 = most work). */
  options?: GuideOption[];
  /** A real screenshot shown at the end of the section. */
  image?: { src: string; alt: string; width: number; height: number; caption?: string };
  /** Printable files with a flat preview image (no phone frame). */
  downloads?: {
    preview: { src: string; alt: string; width: number; height: number };
    files: { label: string; detail: string; href: string }[];
  };
};

export type GuideOption = {
  icon: 'browser' | 'reminders' | 'alarm' | 'shortcuts' | 'terminal' | 'app';
  name: string;
  /** What it takes, in a few words, e.g. "24 alarms". */
  effort: string;
  level: 1 | 2 | 3;
  note: string;
  ours?: boolean;
};

export type GuideComparisonRow = {
  name: string;
  platforms: string;
  price: string;
  bestFor: string;
  note: string;
  ours?: boolean;
  /** Official page of a third-party app (nofollow). */
  url?: string;
  urlLabel?: string;
};

/** Feature table with one row per app; every row has one cell per column. */
export type GuideFeatureTable = {
  id: string;
  title: string;
  intro: string;
  columns: string[];
  rows: { name: string; cells: string[]; ours?: boolean }[];
};

export type GuideSource = { label: string; url: string };

export type GlanceAwayGuide = {
  slug: string;
  /** Short label used in breadcrumbs and related links. */
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  publishedAt: string;
  updatedAt: string;
  /** App Store Connect campaign token (ct) for clicks from this page. */
  campaign: string;
  hasTimer?: boolean;
  /** Page language; English when unset. German guides live under /de/ and set their own path. */
  locale?: 'en' | 'de';
  path?: string;
  /** Path of the same page in the other language (hreflang). */
  alternatePath?: string;
  sections: GuideSection[];
  featureTable?: GuideFeatureTable;
  /** One need per app, in the order of the feature table; shown as a picker. */
  picksTitle?: string;
  picks?: { need: string; app: string; text: string }[];
  comparisonTitle?: string;
  comparisonIntro?: string;
  comparison?: GuideComparisonRow[];
  /** Screenshot and App Store link placed after sections[afterSection]. */
  midCta?: { afterSection: number; title: string; text: string };
  cta: { title: string; text: string };
  faq: { question: string; answer: string }[];
  sources: GuideSource[];
};

export const aaoComputerUsage: GuideSource = {
  label: 'American Academy of Ophthalmology: Computers, Digital Devices and Eye Strain',
  url: 'https://www.aao.org/eye-health/tips-prevention/computer-usage',
};

export const aoaComputerVision: GuideSource = {
  label: 'American Optometric Association: Computer vision syndrome',
  url: 'https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome',
};

export const studyTalens: GuideSource = {
  label: 'Talens-Estarelles et al. (2023): Testing the 20-20-20 rule, Contact Lens and Anterior Eye',
  url: 'https://pubmed.ncbi.nlm.nih.gov/35963776/',
};

export const studyJohnson: GuideSource = {
  label: 'Johnson and Rosenfield (2023): 20-20-20 rule, are these numbers justified? Optometry and Vision Science',
  url: 'https://pubmed.ncbi.nlm.nih.gov/36473088/',
};

const aaoBlueLight: GuideSource = {
  label: 'American Academy of Ophthalmology: Should you be worried about blue light?',
  url: 'https://www.aao.org/eye-health/tips-prevention/should-you-be-worried-about-blue-light',
};

const appleMacAutomations: GuideSource = {
  label: 'Apple Support: Create an automation in Shortcuts on Mac',
  url: 'https://support.apple.com/en-us/125148',
};

const appleShortcutsTriggers: GuideSource = {
  label: 'Apple Shortcuts User Guide: Event triggers on iPhone or iPad',
  url: 'https://support.apple.com/guide/shortcuts/apd932ff833f/ios',
};

const appleScriptNotifications: GuideSource = {
  label: 'Apple Mac Automation Scripting Guide: Displaying notifications and alerts',
  url: 'https://developer.apple.com/library/archive/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/DisplayNotifications.html',
};

const howToGeekHourly: GuideSource = {
  label: 'How-To Geek: How to set hourly recurring reminders on iPhone and iPad',
  url: 'https://www.howtogeek.com/663389/how-to-set-hourly-recurring-reminders-on-iphone-and-ipad/',
};

export const glanceAwayGuides: GlanceAwayGuide[] = [
  {
    slug: '20-20-20-rule-timer',
    navLabel: '20-20-20 timer',
    title: '20-20-20 Rule Timer: Free Online Eye Break Timer',
    description:
      'Free 20-20-20 rule timer in your browser: work for 20 minutes, then look 20 feet away for 20 seconds. With a chime, a countdown in the tab, and longer breaks if you want them.',
    eyebrow: '20-20-20 rule timer',
    headline: 'The free 20-20-20 rule timer that tells you when to look away.',
    intro:
      'The 20-20-20 rule: every 20 minutes, look at something about 20 feet away for 20 seconds. Press start and keep working. This eye break reminder chimes when it is time to look away and counts the 20 seconds for you.',
    primaryKeyword: '20 20 20 rule timer',
    secondaryKeywords: [
      '20-20-20 timer online',
      'eye break timer online',
      'break timer for work',
      'look away from screen every 20 minutes',
      '20 20 20 rule for eye strain',
      '20 20 20 rule for screen time',
      'eye break timer',
      '20 20 20 rule reminder',
    ],
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-28',
    campaign: 'seo_timer',
    hasTimer: true,
    alternatePath: '/de/apps/glanceaway/20-20-20-regel-timer/',
    sections: [
      {
        heading: 'What is the 20-20-20 rule for eyes?',
        paragraphs: [
          'Every 20 minutes of screen time, look at something about 20 feet (6 meters) away for at least 20 seconds. The American Optometric Association recommends the rule to ease digital eye strain.',
          'Up close, the focusing muscles in your eyes work the whole time. Looking into the distance lets them relax for a moment. You also tend to blink again, which you do much less while staring at a screen. For the full picture, see [how to reduce eye strain from screens](/apps/glanceaway/eye-strain-from-screens/).',
        ],
      },
      {
        heading: 'Does the 20-20-20 rule work?',
        paragraphs: [
          'The research is thinner than the rule’s popularity suggests. In one 2023 study, 29 computer users with eye strain got 20-20-20 reminders on their laptops for two weeks. Their eye strain and dry eye symptoms went down, but came back within a week after the reminders stopped.',
          'Another 2023 study had 30 young adults read on a tablet for 40 minutes, with a 20 second break every 5, 10, or 20 minutes, or no break at all. The breaks made no measurable difference to their symptoms, and the authors concluded that 20 second breaks are not supported as a treatment for digital eye strain.',
          'My take: treat the rule as an easy way to remember regular breaks, not as a cure. If 20 seconds feels too short, set the timer to a 1 or 5 minute break. And if your eyes keep bothering you, see an eye doctor. This timer is a habit tool, not medical advice.',
        ],
      },
      {
        heading: 'How to do the 20-20-20 rule with this timer',
        howTo: true,
        steps: [
          {
            title: 'Start the timer and go back to work',
            text: 'Pick 20, 30, 45 or 60 minutes and a break of 20 seconds, 1 minute or 5 minutes, then press start. Keep this tab open; the tab title shows the countdown, so you can check it without switching windows.',
          },
          {
            title: 'Look away when it chimes',
            text: 'Find something far away: a window, the end of a hallway, a tree outside. Let your eyes rest on it until the break is over.',
          },
          {
            title: 'Repeat for the rest of the day',
            text: 'The next focus block starts automatically after each break, and the timer counts the breaks you take today. The habit only helps if it repeats.',
          },
        ],
      },
      {
        heading: 'Why a browser timer is only half the solution',
        paragraphs: [
          'A browser tab works while you sit at the computer with this tab open. It does not follow you to your phone, it stops when you close the browser, and a chime is easy to ignore when you are in the middle of something.',
          'That is why I built GlanceAway. It runs the same 20-20-20 rhythm on iPhone and Mac, shows a calm full-screen break on Mac so you actually look away, waits while you are in a video call, and keeps a streak so you can see whether the habit sticks. If you want to compare options first, here are [the best 20-20-20 rule apps](/apps/glanceaway/20-20-20-rule-app/).',
        ],
      },
      {
        heading: 'Tips that make the 20 seconds count',
        bullets: [
          'Look as far as you can. A window is better than the wall behind your monitor.',
          'Blink slowly a few times during the break.',
          'Stand up every second or third break. Your neck and back will thank you too.',
          'If 20 minutes feels too often at first, switch the timer to 30 or 45 minutes and work your way down. A break you actually take beats a perfect schedule you skip.',
        ],
      },
    ],
    midCta: {
      afterSection: 3,
      title: 'The same timer, on your iPhone and Mac.',
      text: 'GlanceAway keeps the 20-20-20 rhythm going when this tab is closed, and shows a full-screen break on Mac that is hard to ignore.',
    },
    cta: {
      title: 'Let your iPhone and Mac do the timing.',
      text: 'GlanceAway runs the 20-20-20 rhythm in the background on iPhone and Mac, with full-screen breaks on Mac and stats that show your streak.',
    },
    faq: [
      {
        question: 'Is it better to close your eyes or look far away?',
        answer:
          'Both give your eyes a rest. The 20-20-20 rule asks you to look into the distance because that lets the focusing muscles relax. Closing your eyes or blinking slowly a few times during the break helps against dryness, so you can combine the two.',
      },
      {
        question: 'Do I do the 20-20-20 rule with or without glasses?',
        answer:
          'Keep wearing the glasses you see far away with, so the faraway point is sharp. If you wear reading or computer glasses that blur the distance, look over them or take them off for the 20 seconds.',
      },
      {
        question: 'Is 20 feet a strict distance?',
        answer:
          'No. The point is to look far enough away that your eyes stop focusing up close. About 6 meters or more works, and looking out of a window is ideal.',
      },
      {
        question: 'Will this timer work in the background?',
        answer:
          'On a computer, yes, as long as the tab stays open and the computer stays awake. It keeps time in background tabs, shows the countdown in the tab title, and can send a notification when a break starts if you turn notifications on. Phones pause web pages when you switch apps, so on a phone keep the page open or use an app.',
      },
      {
        question: 'Can I get a 20-20-20 reminder on Windows or Android?',
        answer:
          'This browser timer works on any computer, Windows included. For a desktop app, Stretchly is free on Windows, Mac, and Linux; more options are in the [20-20-20 rule apps compared](/apps/glanceaway/20-20-20-rule-app/). GlanceAway itself runs on iPhone and Mac only.',
      },
      {
        question: 'Is there a 20-20-20 timer app for iPhone and Mac?',
        answer:
          'Yes. GlanceAway is an eye break timer for iPhone and Mac built around the 20-20-20 rule. The free version covers 3 breaks a day; premium removes the limit.',
      },
    ],
    sources: [aoaComputerVision, aaoComputerUsage, studyTalens, studyJohnson],
  },
  {
    slug: '20-20-20-rule-app',
    navLabel: '20-20-20 apps',
    title: 'Break Reminder and 20-20-20 Rule Apps for Mac and iPhone',
    description:
      'Five break reminder apps for Mac side by side: full-screen breaks, video calls, skipping, and price. Plus 20-20-20 rule apps for iPhone and a free option for Windows.',
    eyebrow: 'break reminder apps',
    headline: 'Break reminder and 20-20-20 apps, compared.',
    intro:
      'Short answer: for one rhythm on iPhone and Mac, try GlanceAway (my own app, disclosed below). On a Mac alone, LookAway, Time Out, and Intermission are good picks, and Stretchly is free on every desktop system. For a simple phone reminder, Eye Care 20 20 20 or 20.20.20 will do.',
    primaryKeyword: '20-20-20 rule app',
    secondaryKeywords: [
      '20 20 20 rule app iphone',
      '20 20 20 rule app mac',
      'best app for eye strain',
      'eye break app',
      'break reminder app mac',
      'best break reminder app mac',
      'mac break reminder',
    ],
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-28',
    campaign: 'seo_apps',
    sections: [
      {
        heading: 'What to look for in a 20-20-20 app',
        bullets: [
          'A reminder you cannot miss. A small notification is easy to swipe away. A full-screen break works better at a desk.',
          'Respect for your work. Breaks should wait during video calls and give you a short heads-up before they start.',
          'Every device you use. If you switch between Mac and iPhone during the day, the rhythm should follow you.',
          'Stats you can check. Streaks show whether you are actually taking breaks, not just dismissing them.',
          'No account, little data. A timer does not need your email address.',
        ],
      },
      {
        heading: 'How I compared these apps',
        paragraphs: [
          'I looked at the apps that show up when you search the App Store and Google for 20-20-20, eye break, and break reminder, and checked their official listings and websites in December 2026. I compared what the makers state there and did not test the other apps side by side. Prices and features change, so check before you decide. No app at all yet? The [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) runs in your browser.',
          'Full disclosure: GlanceAway is my own app. I built it because I wanted full-screen breaks on my Mac and the same rhythm on my iPhone in one app. I still list the others because one of them may fit you better. Most of them differ less in the timer itself than in how hard the reminder is to ignore and which devices it covers. More about mine: [GlanceAway for Mac](/apps/glanceaway/mac/).',
        ],
      },
    ],
    picksTitle: 'Which break reminder app for Mac fits you?',
    picks: [
      {
        need: 'Mac and iPhone in one app',
        app: 'GlanceAway',
        text: 'This one is mine. The free version stops at 3 breaks a day, and it only recognizes a call while your camera is on.',
      },
      {
        need: 'The most automatic pausing',
        app: 'LookAway',
        text: 'It waits for calls, videos, screen sharing, and full-screen games. It is also one of the pricier options.',
      },
      {
        need: 'A schedule in every detail',
        app: 'Time Out',
        text: 'Several kinds of breaks, themes, and scripts. The current version needs macOS 26.',
      },
      {
        need: 'Low one-time price, strict breaks',
        app: 'Intermission',
        text: '$7.99 once, and you can switch skipping off completely.',
      },
      {
        need: 'Free and open source',
        app: 'Stretchly',
        text: 'It also runs on Windows and Linux. macOS may ask you to confirm the first launch in System Settings.',
      },
    ],
    featureTable: {
      id: 'mac',
      title: 'Break reminder apps for Mac compared',
      intro: 'From official listings and websites, December 2026. US prices.',
      columns: ['Break style', 'During calls', 'Skipping', 'Price', 'Needs'],
      rows: [
        {
          name: 'GlanceAway',
          cells: [
            'Full screen on every display',
            'Waits while a camera is on. Audio-only calls are not recognized',
            'Hold for 3 seconds, or snooze up to twice',
            'Free for 3 breaks a day. $9.99 a year or $24.99 once',
            'macOS 13',
          ],
          ours: true,
        },
        {
          name: 'LookAway',
          cells: [
            'Covers the screen or slides your desktop apart',
            'Waits during meetings and calls, videos, and screen sharing',
            'Skip and snooze, with snooze limits',
            'From $19 once on its website, with one year of updates',
            'macOS 13',
          ],
        },
        {
          name: 'Time Out',
          cells: [
            'Themed breaks with a progress bar',
            'Rules for FaceTime, Teams, and Zoom meetings',
            'Buttons to postpone or skip',
            'Free, some features need Premium: $1.99 a month, $19.99 a year, or $79.99 once',
            'macOS 26',
          ],
        },
        {
          name: 'Intermission',
          cells: [
            'Full screen on every display, or a notification',
            'Waits during calls, videos, screen sharing, and full-screen apps',
            'Right away, after a short wait, or not at all',
            '7 days free, then $7.99 once',
            'macOS 13',
          ],
        },
        {
          name: 'Stretchly',
          cells: [
            'A window, or full screen if you turn it on',
            'No call detection listed. Pauses during Do Not Disturb',
            'Postpone once, then skip. Strict mode available',
            'Free, open source',
            'macOS 13, Windows, or Linux',
          ],
        },
      ],
    },
    comparisonTitle: 'All eight apps at a glance',
    comparisonIntro: 'Mac and iPhone. Listing details as of December 2026.',
    comparison: [
      {
        name: 'GlanceAway',
        platforms: 'iPhone, Mac',
        price: 'Free: 3 breaks a day. Premium $9.99 a year or $24.99 once',
        bestFor: 'One rhythm across iPhone and Mac',
        note: 'Full-screen breaks on Mac, menu bar timer, a heads-up before each break, waits while your camera is on, streaks and stats. No account.',
        ours: true,
      },
      {
        name: 'LookAway',
        platforms: 'Mac (iPhone and iPad through the LookAway Mirror companion)',
        price: 'From $19 once on its website, subscription or lifetime in the App Store',
        bestFor: 'A polished Mac break app',
        note: 'Waits for calls, videos, and games to end, and adds posture and blink reminders.',
        url: 'https://lookaway.com',
        urlLabel: 'lookaway.com',
      },
      {
        name: 'Time Out',
        platforms: 'Mac',
        price: 'Free, optional Premium',
        bestFor: 'Customizable Mac breaks',
        note: 'Short and long breaks with many options for how they look and behave. The current version needs macOS 26.',
        url: 'https://www.dejal.com/timeout/',
        urlLabel: 'dejal.com',
      },
      {
        name: 'Intermission',
        platforms: 'Mac',
        price: '7-day trial, then $7.99 once',
        bestFor: 'Choosing how strict breaks are',
        note: 'Shows breaks as a subtle reminder or full screen, depending on how firm a stop you want.',
        url: 'https://tryintermission.com',
        urlLabel: 'tryintermission.com',
      },
      {
        name: 'Stretchly',
        platforms: 'Mac, Windows, Linux',
        price: 'Free, open source',
        bestFor: 'Windows and Linux, or zero cost',
        note: 'Break reminders for any desktop computer, with short micro breaks and longer pauses.',
        url: 'https://hovancik.net/stretchly/',
        urlLabel: 'hovancik.net',
      },
      {
        name: 'Eye Care 20 20 20',
        platforms: 'iPhone, iPad',
        price: 'Free, optional subscription',
        bestFor: 'A simple phone reminder',
        note: 'A repeating 20 minute reminder for your phone.',
        url: 'https://apps.apple.com/us/app/eye-care-20-20-20/id967901219',
        urlLabel: 'App Store',
      },
      {
        name: '20.20.20: Eye Care & Tracker',
        platforms: 'iPhone, Apple Watch',
        price: 'Free, Plus from $0.99 a month',
        bestFor: 'Reminders on your wrist',
        note: 'Reminds you every 20 minutes and tracks your progress over time.',
        url: 'https://apps.apple.com/us/app/20-20-20-eye-care-tracker/id872763741',
        urlLabel: 'App Store',
      },
      {
        name: 'Eye Reliever',
        platforms: 'iPhone',
        price: 'Free, no in-app purchases',
        bestFor: 'A free phone reminder',
        note: 'Simple break reminders on iPhone without any purchases. Last updated in February 2020.',
        url: 'https://apps.apple.com/us/app/eye-reliever/id1451148741',
        urlLabel: 'App Store',
      },
    ],
    midCta: {
      afterSection: 1,
      title: 'Want to try mine first?',
      text: 'GlanceAway runs on iPhone and Mac, shows a full-screen break on Mac, and needs no account.',
    },
    cta: {
      title: 'Try the one that works on iPhone and Mac.',
      text: 'GlanceAway keeps the 20-20-20 rhythm on your iPhone and Mac, with full-screen breaks on Mac and stats that show your streak.',
    },
    faq: [
      {
        question: 'What is the best app for the 20-20-20 rule?',
        answer:
          'It depends on your setup. If you only want a phone reminder, a simple free app is enough. If you work at a Mac and also use an iPhone, an app that runs on both and shows a full-screen break, such as GlanceAway, makes the habit much harder to skip.',
      },
      {
        question: 'What is the best break reminder app for Mac?',
        answer:
          'It depends on what bothers you most. For Mac and iPhone together, GlanceAway (my own app). For the most automatic pausing, LookAway. For a one-time price under $10, Intermission. For zero cost, Stretchly. The [table above](#mac) shows how they differ.',
      },
      {
        question: 'Which Mac break apps wait during video calls?',
        answer:
          'LookAway and Intermission list automatic pausing for meetings and calls. Time Out has rules for FaceTime, Teams, and Zoom meetings. GlanceAway waits while a camera is in use, so it does not recognize audio-only calls. Stretchly lists no call detection, but it pauses during Do Not Disturb.',
      },
      {
        question: 'Is there a 20-20-20 app for Mac?',
        answer:
          'Yes. GlanceAway, LookAway, Time Out, Intermission, and Stretchly all run on Mac. GlanceAway also runs on iPhone with the same rhythm.',
      },
      {
        question: 'Is there a 20-20-20 rule app for iPhone?',
        answer:
          'Yes. On iPhone (iOS), GlanceAway, Eye Care 20 20 20, 20.20.20, and Eye Reliever all remind you every 20 minutes. 20.20.20 also runs on Apple Watch.',
      },
      {
        question: 'Is there a 20-20-20 rule app for Windows?',
        answer:
          'Stretchly is free and open source on Windows, Mac, and Linux. Without installing anything, the [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) runs in any browser.',
      },
      {
        question: 'Can I use the 20-20-20 rule without an app?',
        answer:
          'Yes, any timer works. The [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) on this site runs in your browser. Apps help because they keep running when the tab is closed and make the break harder to ignore.',
      },
      {
        question: 'Do eye break apps help with eye strain?',
        answer:
          'They help you take the regular breaks that eye care organizations recommend for digital eye strain. They are not a treatment. More habits that help are in [how to reduce eye strain from screens](/apps/glanceaway/eye-strain-from-screens/). If symptoms persist, see an eye doctor.',
      },
    ],
    sources: [aoaComputerVision],
  },
  {
    slug: 'eye-strain-from-screens',
    navLabel: 'Eye strain from screens',
    title: 'How to Get Rid of Eye Strain From Screens: 8 Fixes',
    description:
      'Get rid of eye strain fast: look 20 feet away for 20 seconds, blink slowly, and move your screen back. 8 fixes from eye care organizations, and when to see a doctor.',
    eyebrow: 'eye strain from screens',
    headline: 'How to get rid of eye strain from screens.',
    intro:
      'To get rid of eye strain from screens, rest your eyes first: look at something far away and blink slowly for a minute. Eye strain from screens, also called digital eye strain or computer vision syndrome, usually eases with a few habits: take a break every 20 minutes, blink more, and keep your screen at arm’s length and slightly below eye level. Here are eight habits eye care organizations recommend, and when to see an eye doctor.',
    primaryKeyword: 'how to get rid of eye strain',
    secondaryKeywords: [
      'how to reduce eye strain from screens',
      'how to fix eye strain',
      'eye strain from computer',
      'eye strain from phone',
      'dry eyes from screen time',
      'computer eye strain relief',
      'digital eye strain',
    ],
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-23',
    campaign: 'seo_strain',
    sections: [
      {
        heading: 'What causes digital eye strain?',
        paragraphs: [
          'Looking at something close for a long time keeps the focusing muscles in your eyes working without a pause. On top of that, we blink far less at a screen: about 5 to 7 times a minute instead of the usual 15, according to the American Academy of Ophthalmology. Fewer blinks mean drier eyes.',
          'Typical signs are eye strain, headaches, blurred vision, dry eyes, and neck and shoulder pain, as the American Optometric Association lists them. They usually ease once you step away from the screen.',
        ],
      },
      {
        heading: '8 fixes that get rid of eye strain',
        steps: [
          {
            title: 'Follow the 20-20-20 rule',
            text: 'Every 20 minutes, look at something about 20 feet away for 20 seconds. Eye care organizations recommend it often, and it is easy to forget. A [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) or an [eye break app](/apps/glanceaway/20-20-20-rule-app/) solves that.',
          },
          {
            title: 'Blink on purpose',
            text: 'Use each break to blink slowly a few times. Some people put a small note on their screen as a reminder.',
          },
          {
            title: 'Move the screen back and down',
            text: 'Sit about an arm’s length (around 25 inches) from your monitor, with the screen slightly below eye level so you look a little downward.',
          },
          {
            title: 'Match brightness to the room',
            text: 'A screen that is much brighter than its surroundings makes your eyes work harder. Turn brightness down in dim rooms and at night, and raise contrast instead.',
          },
          {
            title: 'Cut glare',
            text: 'Avoid windows or lamps reflecting in the screen. A matte screen filter can help.',
          },
          {
            title: 'Keep your eyes moist',
            text: 'Lubricating eye drops (artificial tears) can help when your eyes feel dry. In a dry, warm room, a humidifier adds moisture to the air.',
          },
          {
            title: 'Give your phone the same rules',
            text: 'Phones are held closer than monitors, so the strain can be similar. Hold it a little further away and take the same breaks.',
          },
          {
            title: 'Get your eyes checked',
            text: 'An outdated prescription or uncorrected vision makes screen work harder. Tell your eye doctor how much time you spend at screens; some people benefit from glasses made for computer distance.',
          },
        ],
      },
      {
        heading: 'What about blue light glasses?',
        paragraphs: [
          'The American Academy of Ophthalmology does not recommend blue light glasses for eye strain. Discomfort from screens comes mostly from how we use them, long close-up focus and too little blinking, not from the blue light itself.',
        ],
      },
      {
        heading: 'When to see an eye doctor',
        paragraphs: [
          'Screen-related eye strain is usually temporary. If your symptoms do not ease after breaks, keep coming back, or come with pain or changes in vision, see an optometrist or ophthalmologist. This page is general information, not medical advice.',
        ],
      },
    ],
    midCta: {
      afterSection: 1,
      title: 'Habit one, on autopilot.',
      text: 'GlanceAway reminds you every 20 minutes on iPhone and Mac and shows a calm full-screen break on Mac.',
    },
    cta: {
      title: 'Make the breaks automatic.',
      text: 'GlanceAway reminds you to look away every 20 minutes on iPhone and Mac, shows a calm full-screen break on Mac, and tracks your streak. Free to try with 3 breaks a day; premium removes the limit.',
    },
    faq: [
      {
        question: 'How long does eye strain from screens last?',
        answer:
          'Usually not long. Symptoms typically ease after you rest your eyes or stop using the screen. If they last or keep returning, talk to an eye doctor.',
      },
      {
        question: 'Is eye strain from screens permanent?',
        answer:
          'Eye care organizations describe digital eye strain as uncomfortable but generally temporary; it usually goes away with rest. Persistent symptoms are worth checking, since they can point to an uncorrected vision problem or dry eye.',
      },
      {
        question: 'Is phone eye strain different from computer eye strain?',
        answer:
          'The causes are the same: close focus and less blinking. Because phones are held closer and used in short, frequent bursts, breaks and distance matter just as much.',
      },
      {
        question: 'What is the fastest way to relieve eye strain?',
        answer:
          'Look away from the screen at something far away, blink slowly several times, and rest your eyes for a few minutes. Artificial tears can help if your eyes feel dry.',
      },
    ],
    sources: [aaoComputerUsage, aoaComputerVision, aaoBlueLight],
  },
  {
    slug: 'mac-break-reminder-without-app',
    navLabel: 'Mac break reminder, no app',
    title: 'How to Set a Break Reminder on Mac Without Installing an App',
    description:
      'Four ways to get a break reminder on your Mac without installing anything: a browser timer, Reminders, a one-line Terminal command, and Shortcuts automations. What each one can and cannot do.',
    eyebrow: 'Break reminder on Mac',
    headline: 'How to set a break reminder on Mac without installing an app.',
    intro:
      'Short answer: macOS has no built-in alarm that repeats every 20 minutes. Without installing anything, the quickest option is a browser timer. Built into the Mac, Reminders can repeat every hour, a one-line Terminal command can pop up a reminder every 20 minutes, and Shortcuts can run at set times of day.',
    primaryKeyword: 'break reminder mac',
    secondaryKeywords: [
      'how to set a break reminder on mac',
      'mac reminder every 20 minutes',
      'repeating reminder mac',
      'mac break timer without app',
      'hourly reminder mac',
    ],
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    campaign: 'seo_mac_reminder',
    sections: [
      {
        heading: 'The four options at a glance',
        options: [
          { icon: 'browser', name: 'Browser timer', effort: 'One open tab', level: 1, note: 'Every 20 minutes, set up in seconds. Stops when you close the tab.' },
          { icon: 'reminders', name: 'Reminders app', effort: 'Tick off each one', level: 2, note: 'Repeats every hour at most, and only after you tick off the last one.' },
          { icon: 'terminal', name: 'Terminal', effort: 'One command', level: 2, note: 'Any interval, including 20 minutes. Stops when you close the window.' },
          { icon: 'shortcuts', name: 'Shortcuts', effort: 'One per break time', level: 3, note: 'Runs at fixed times of day, so every 20 minutes means many automations.' },
        ],
      },
      {
        heading: 'Option 1: a free timer in your browser',
        paragraphs: [
          'Open the [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/), press start, and keep the tab open. It chimes every 20 minutes and counts the 20 second break for you. Pin the tab so you do not close it by accident.',
          'The catch: close the tab or quit the browser, and the reminders stop. It also does not remember your streak or pause during video calls.',
        ],
      },
      {
        heading: 'Option 2: an hourly reminder in the Reminders app',
        howTo: true,
        steps: [
          { title: 'Create a reminder', text: 'Open Reminders and add a new reminder, for example “Look away for 20 seconds.”' },
          { title: 'Give it a time', text: 'Add a date and a time. The repeat options for hours only appear once the reminder has a time.' },
          { title: 'Repeat every hour', text: 'Under Repeat, choose Custom and set it to every 1 hour.' },
          { title: 'Tick it off after each break', text: 'A repeating reminder only schedules the next one after you mark the current one as completed.' },
        ],
        paragraphs: [
          'Hourly is the shortest interval Reminders offers, so this fits a regular stand-up or water break better than the 20-20-20 rule. If you forget to tick one off, the next one will not come.',
        ],
      },
      {
        heading: 'Option 3: one line in Terminal',
        paragraphs: [
          'Open Terminal (in Applications, Utilities) and paste this line. Every 20 minutes (1,200 seconds), it shows a small window that stays until you click OK, so it is hard to miss:',
        ],
        code: 'while true; do sleep 1200; osascript -e \'display alert "Eye break" message "Look at something 20 feet away for 20 seconds."\'; done',
        bullets: [
          'The next 20 minutes start after you click OK.',
          'Change 1200 to 1800 for every 30 minutes, or to 3600 for every hour.',
          'To stop it, press Control-C in Terminal or close the window. After a restart, paste it again.',
        ],
      },
      {
        heading: 'Option 4: Shortcuts automations',
        paragraphs: [
          'Since macOS Tahoe, the Shortcuts app on Mac has automations. In Shortcuts, open Automations, create a new one, and choose Time of Day. Pick a time, repeat it daily, choose Run Immediately, and add a Show Notification action with your break message.',
          'Each automation runs at one time of day. That works well for a few fixed breaks, like lunch and mid-afternoon. For every 20 minutes over an eight-hour day you would need 24 of them, which is when a dedicated app starts to make sense.',
        ],
      },
      {
        heading: 'When an app is worth it',
        paragraphs: [
          'The built-in options all remind you. None of them makes the break hard to skip, waits until your video call ends, or shows whether you actually took your breaks. That is what break apps add. GlanceAway is mine: it shows a calm full-screen break on your Mac every 20 minutes and keeps the same rhythm on your iPhone. If you want to compare first, see [20-20-20 rule apps for iPhone and Mac](/apps/glanceaway/20-20-20-rule-app/).',
        ],
      },
    ],
    midCta: {
      afterSection: 2,
      title: 'Rather have it run by itself?',
      text: 'GlanceAway sits in your Mac menu bar and shows a full-screen break every 20 minutes, without a tab to keep open.',
    },
    cta: {
      title: 'A break reminder that keeps running.',
      text: 'GlanceAway reminds you to look away every 20 minutes on Mac and iPhone, waits during video calls, and tracks your streak. Free to try with 3 breaks a day.',
    },
    faq: [
      {
        question: 'Can I set a reminder every 20 minutes on a Mac?',
        answer:
          'Not with Reminders or Calendar; their shortest repeat is one hour. A browser timer such as the [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/), a one-line Terminal command, or a break app can remind you every 20 minutes.',
      },
      {
        question: 'Why did my hourly Mac reminder stop repeating?',
        answer:
          'A repeating reminder only creates the next one after you mark the current one as completed. Tick off the overdue reminder and it continues.',
      },
      {
        question: 'Does the Terminal reminder keep running after a restart?',
        answer:
          'No. It runs as long as that Terminal window is open. After a restart or logging out, paste the line again.',
      },
      {
        question: 'Is there a built-in break reminder in macOS?',
        answer:
          'No. Screen Time tracks how long you use your Mac, but it does not remind you to take regular breaks. For eye breaks, use one of the options above or see [how to get rid of eye strain from screens](/apps/glanceaway/eye-strain-from-screens/).',
      },
    ],
    sources: [appleMacAutomations, appleScriptNotifications, howToGeekHourly, aaoComputerUsage],
  },
  {
    slug: 'iphone-reminder-every-20-minutes',
    navLabel: 'iPhone reminder every 20 min',
    title: 'How to Set a Repeating Reminder Every 20 Minutes on iPhone',
    description:
      'iPhone has no built-in reminder that repeats every 20 minutes. Three workarounds with Reminders, Clock alarms, and Shortcuts, what each one cannot do, and when an app is simpler.',
    eyebrow: 'iPhone reminder every 20 minutes',
    headline: 'How to set a repeating reminder every 20 minutes on iPhone.',
    intro:
      'Short answer: iPhone cannot repeat a reminder every 20 minutes out of the box. Reminders repeats every hour at most (and only on some lists), and the Clock timer does not repeat at all. The easiest workaround: create three hourly reminders, at :00, :20, and :40. Alarms and Shortcuts automations work too, but you need one per time.',
    primaryKeyword: 'repeating reminder every 20 minutes iphone',
    secondaryKeywords: [
      'iphone reminder every 20 minutes',
      'how to set a recurring timer on iphone',
      'repeat timer iphone',
      'iphone hourly reminder',
      '20 20 20 rule reminder iphone',
    ],
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    campaign: 'seo_iphone_20min',
    sections: [
      {
        heading: 'Your options at a glance',
        options: [
          { icon: 'reminders', name: 'Reminders', effort: '3 reminders', level: 2, note: 'Hourly at :00, :20 and :40. Only on some lists, and you tick off each one.' },
          { icon: 'alarm', name: 'Clock alarms', effort: '24 alarms', level: 3, note: 'One alarm per break. Loud, even in silent mode.' },
          { icon: 'shortcuts', name: 'Shortcuts', effort: '24 automations', level: 3, note: 'One automation per break time, each set up by hand.' },
          { icon: 'app', name: 'GlanceAway', effort: 'Set once', level: 1, note: 'A reminder every 20 minutes on iPhone and Mac.', ours: true },
        ],
      },
      {
        heading: 'Why there is no 20 minute option',
        paragraphs: [
          'Reminders can repeat hourly, daily, weekly, and longer, but not by the minute. The Clock timer counts down once and stops. Alarms ring at a fixed time of day. So every built-in route to “every 20 minutes” combines several reminders or alarms.',
        ],
      },
      {
        heading: 'Workaround 1: three hourly reminders',
        howTo: true,
        steps: [
          { title: 'Create the first reminder', text: 'Open Reminders, add “Look away for 20 seconds,” tap the info button, turn on Date and Time, and set it to the full hour, for example 9:00.' },
          { title: 'Repeat it hourly', text: 'Tap Repeat and choose Hourly. The option only appears once the reminder has a time, and only on some lists (see below).' },
          { title: 'Add two more', text: 'Create the same reminder for 9:20 and 9:40, both repeating hourly.' },
          { title: 'Tick each one off', text: 'Mark a reminder as completed after your break. Only then does it schedule the next hour.' },
        ],
        paragraphs: [
          'Three reminders, 20 minutes apart and each repeating hourly, add up to one every 20 minutes. The catch: a reminder you do not tick off does not come back. That keeps your evening quiet, but the next morning you need to set the times again. Hourly is not offered everywhere: users report it is missing on work (Exchange) lists, and in my test on iOS 27 a list stored only on the iPhone offered Daily and longer, nothing shorter. Try a list stored in iCloud; if Hourly still does not appear, use workaround 3.',
        ],
      },
      {
        heading: 'Workaround 2: alarms in the Clock app',
        paragraphs: [
          'Create an alarm for each break time, for example 9:20, 9:40, 10:00, and so on, and give each a label. Alarms ring even in silent mode, which makes them hard to miss, but also loud in a meeting. For an eight-hour day you need 24 alarms, and you switch them on and off together by hand.',
        ],
      },
      {
        heading: 'Workaround 3: Shortcuts automations',
        paragraphs: [
          'In Shortcuts, open Automation, tap the plus button, and choose Time of Day. Pick a time, set it to repeat daily, choose Run Immediately, and add a Show Notification action. Repeat for every break time.',
          'Like alarms, each automation covers one time. Apple notes that some automations need you to unlock your iPhone first. This route fits a few fixed breaks better than one every 20 minutes.',
        ],
        image: {
          src: '/apps/glanceaway/guides/iphone-shortcuts-time-of-day.webp',
          alt: 'Shortcuts on iPhone: a Time of Day automation set to 09:20, repeating daily, with Run Immediately selected.',
          width: 804,
          height: 1748,
          caption: 'The Shortcuts app on iPhone: one automation per break time, here 09:20, daily.',
        },
      },
      {
        heading: 'Simpler: a timer or an app',
        paragraphs: [
          'For a single session, open the [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) in Safari and keep it on screen. For every day, an app is less work than 24 alarms. GlanceAway is mine: it reminds you every 20 minutes on iPhone and Mac with the same rhythm. Other options are compared in [20-20-20 rule apps for iPhone and Mac](/apps/glanceaway/20-20-20-rule-app/).',
        ],
      },
    ],
    midCta: {
      afterSection: 2,
      title: 'Skip the setup.',
      text: 'GlanceAway reminds you every 20 minutes on iPhone and Mac, no reminders to tick off.',
    },
    cta: {
      title: 'One reminder every 20 minutes, set once.',
      text: 'GlanceAway keeps the 20-20-20 rhythm on your iPhone and Mac, shows a full-screen break on Mac, and tracks your streak. Free to try with 3 breaks a day.',
    },
    faq: [
      {
        question: 'Can the iPhone timer repeat automatically?',
        answer:
          'No. The Clock timer stops after one countdown, and you start it again by hand. For a repeating rhythm, use hourly reminders, several alarms, or an app.',
      },
      {
        question: 'Why does my repeating reminder on iPhone not repeat?',
        answer:
          'A repeating reminder only schedules the next one after you mark the current one as completed. Overdue reminders stay where they are until you tick them off.',
      },
      {
        question: 'How do I set an hourly reminder on iPhone?',
        answer:
          'Create a reminder, turn on Date and Time, then tap Repeat and choose Hourly. If Hourly is missing, move the reminder to a list stored in iCloud. Lists on work accounts or stored only on the iPhone may not offer it; a Shortcuts automation per time works on any iPhone.',
      },
      {
        question: 'What should I do every 20 minutes for my eyes?',
        answer:
          'Look at something about 20 feet (6 meters) away for at least 20 seconds and blink slowly. More habits are in [how to get rid of eye strain from screens](/apps/glanceaway/eye-strain-from-screens/).',
      },
    ],
    sources: [appleShortcutsTriggers, howToGeekHourly, aaoComputerUsage],
  },
  {
    slug: '20-20-20-rule-poster',
    navLabel: '20-20-20 poster',
    title: 'Free 20-20-20 Rule Poster (PDF) for Office, School and Home',
    description:
      'Free printable 20-20-20 rule poster as a PDF: A4 and US Letter, in color or black and white. With a QR code that opens a free 20-20-20 timer. No sign-up.',
    eyebrow: 'Free 20-20-20 rule poster',
    headline: 'A free 20-20-20 rule poster to print and hang next to your screen.',
    intro:
      'Every 20 minutes, look at something about 20 feet (6 meters) away for 20 seconds. This poster puts the rule where you see it: on the office wall, in a classroom, or next to the monitor at home. Download it free as a PDF, in A4 or US Letter, in color or in black and white. The QR code opens a [free 20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) on any phone.',
    primaryKeyword: '20 20 20 rule poster',
    secondaryKeywords: [
      '20 20 20 rule poster pdf',
      '20-20-20 rule printable',
      '20 20 20 rule eye poster',
      'eye strain poster office',
      '20 20 20 rule handout',
    ],
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    campaign: 'seo_poster_202020',
    sections: [
      {
        heading: 'Download the poster',
        paragraphs: [
          'Free to print and share, no sign-up. The black and white version saves ink and prints well on any office printer.',
        ],
        downloads: {
          preview: {
            src: '/apps/glanceaway/poster/20-20-20-rule-poster-preview.webp',
            alt: '20-20-20 rule poster: every 20 minutes, look 20 feet away for 20 seconds, with three steps and a QR code to a free timer.',
            width: 800,
            height: 1132,
          },
          files: [
            { label: 'A4, color', detail: 'PDF, 260 KB', href: '/apps/glanceaway/poster/20-20-20-rule-poster-a4-color.pdf' },
            { label: 'A4, black and white', detail: 'PDF, 115 KB', href: '/apps/glanceaway/poster/20-20-20-rule-poster-a4-mono.pdf' },
            { label: 'US Letter, color', detail: 'PDF, 260 KB', href: '/apps/glanceaway/poster/20-20-20-rule-poster-letter-color.pdf' },
            { label: 'US Letter, black and white', detail: 'PDF, 115 KB', href: '/apps/glanceaway/poster/20-20-20-rule-poster-letter-mono.pdf' },
          ],
        },
      },
      {
        heading: 'What the poster says',
        steps: [
          { title: 'Every 20 minutes', text: 'Pause your screen work for a moment.' },
          { title: 'Look 20 feet away', text: 'Pick something about 6 meters away, like a window or the far end of the room.' },
          { title: 'For 20 seconds', text: 'Let your eyes relax and blink slowly, then go back to work.' },
        ],
      },
      {
        heading: 'Where to hang it',
        bullets: [
          'Next to or just above your monitor, where you look many times an hour.',
          'In shared offices and meeting rooms, as a quiet reminder for the whole team.',
          'In classrooms and computer labs, where students spend long stretches on screens.',
          'At a home desk, for remote work and homework.',
        ],
        paragraphs: [
          'A poster reminds you when you happen to look at it. If you want a reminder that actually interrupts you every 20 minutes, use the [free timer](/apps/glanceaway/20-20-20-rule-timer/) or an app.',
        ],
      },
    ],
    cta: {
      title: 'A reminder that comes to you.',
      text: 'GlanceAway reminds you every 20 minutes on iPhone and Mac, shows a calm full-screen break on Mac, and tracks your streak. Free to try with 3 breaks a day.',
    },
    faq: [
      {
        question: 'Can I print and share the poster for free?',
        answer:
          'Yes. Print it as often as you like and hang it at work, at school, or at home. You can also share the PDF or link to this page.',
      },
      {
        question: 'Which size should I choose?',
        answer:
          'A4 for printers in Europe and most other countries, US Letter for the United States and Canada. Both fit on one sheet without scaling.',
      },
      {
        question: 'What does the QR code open?',
        answer:
          'The free [20-20-20 timer](/apps/glanceaway/20-20-20-rule-timer/) in the browser. It chimes every 20 minutes and counts the 20 seconds for you.',
      },
      {
        question: 'Does the 20-20-20 rule work?',
        answer:
          'Small studies show less eye strain while people follow the reminders, and the benefit fades once they stop. More in [how to get rid of eye strain from screens](/apps/glanceaway/eye-strain-from-screens/).',
      },
    ],
    sources: [aaoComputerUsage, aoaComputerVision],
  },
];

export function glanceAwayGuidePath(slug: string): string {
  return `/apps/glanceaway/${slug}/`;
}

export function glanceAwayGuidePagePath(guide: GlanceAwayGuide): string {
  return guide.path ?? glanceAwayGuidePath(guide.slug);
}

export function getGlanceAwayGuide(slug: string): GlanceAwayGuide | undefined {
  return glanceAwayGuides.find((guide) => guide.slug === slug);
}
