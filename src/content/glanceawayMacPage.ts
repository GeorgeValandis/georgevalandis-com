/** Content for the Mac-focused GlanceAway landing page at /apps/glanceaway/mac/. */

export type MacScreenshot = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

export const glanceAwayMacPath = '/apps/glanceaway/mac/';

export const glanceAwayMacPage = {
  appStoreName: 'Eye Break Timer: GlanceAway',
  eyebrow: 'break reminder for Mac',
  headline: 'A break reminder for Mac that actually makes you look away.',
  intro:
    'GlanceAway is a break reminder for Mac and iPhone: 20-20-20 eye breaks, a calm full-screen overlay, menu bar controls, and breaks that wait while your camera is on.',
  primaryCta: 'View in the App Store',
  secondaryCta: 'See the app',
  availability: 'Free with 3 breaks a day. Premium unlocks unlimited breaks for $9.99 a year or $24.99 once.',
  accent: '#00cfc0',
  background: 'from-[#ecfff7] via-[#f7fbf8] to-[#eef7ff]',
  primaryKeyword: 'break reminder for Mac',
  secondaryKeywords: [
    'eye break app mac',
    'eye break timer app',
    '20-20-20 rule app',
    'screen break reminder',
    'eye rest reminder',
  ],
  updatedAt: '2026-12-28',
  highlights: [
    'Break reminder for Mac with menu bar controls',
    'Full-screen breaks that wait during video calls',
    'Eye break timer for the 20-20-20 rule',
    'Custom work and break intervals',
    'Session stats, streaks, and trends',
    'No account required',
  ],
  screenshots: [
    {
      src: '/apps/glanceaway/mac/island.webp',
      alt: 'GlanceAway on a Mac desktop with a small floating 20-20-20 timer above the work.',
      label: 'Timer',
      width: 1600,
      height: 1209,
    },
    {
      src: '/apps/glanceaway/mac/overlay.webp',
      alt: 'GlanceAway full-screen break on Mac asking you to look at the farthest thing you can see.',
      label: 'Break',
      width: 1600,
      height: 1002,
    },
    {
      src: '/apps/glanceaway/mac/menubar.webp',
      alt: "GlanceAway menu bar panel on Mac with the running timer, today's breaks, and the next stand-up break.",
      label: 'Menu bar',
      width: 1600,
      height: 2080,
    },
    {
      src: '/apps/glanceaway/mac/timer.webp',
      alt: 'GlanceAway session window on Mac counting down a 20 minute focus block with a 20 second eye break.',
      label: 'Session',
      width: 1600,
      height: 2570,
    },
    {
      src: '/apps/glanceaway/mac/statistics.webp',
      alt: 'GlanceAway statistics on Mac with breaks taken, completion rate, streak, and daily breaks chart.',
      label: 'Progress',
      width: 1600,
      height: 1674,
    },
    {
      src: '/apps/glanceaway/mac/settings.webp',
      alt: 'GlanceAway settings on Mac for timer intervals, stand-up reminders, break mix, and notifications.',
      label: 'Settings',
      width: 1600,
      height: 1337,
    },
  ] satisfies MacScreenshot[],
  featureTitle: 'A small break reminder for healthier screen habits.',
  featureIntro:
    'The app is intentionally simple: set a rhythm, stay in your flow, and let GlanceAway create moments where your eyes can reset.',
  features: [
    {
      title: 'Lives in your Mac menu bar',
      description:
        'Start, pause, or check the next break from the menu bar. A heads-up comes 30 seconds before each break, and you can snooze when you are mid-sentence.',
    },
    {
      title: 'Take the break when it matters',
      description:
        'A calm full-screen break makes the reminder obvious, so you actually look away instead of dismissing another tiny alert. In a video call, breaks wait until your camera is off.',
    },
    {
      title: 'Track consistency over time',
      description:
        'Stats show breaks taken, completion rate, streaks, and the time of day your breaks start to slip, so the habit becomes visible.',
    },
  ],
  workflowTitle: 'How GlanceAway fits into your day',
  workflow: [
    {
      title: 'Choose your rhythm',
      description:
        'Start with the classic 20 minute focus and 20 second eye break cadence, or adjust the interval to match your work.',
    },
    {
      title: 'Work without babysitting a timer',
      description:
        'Let gentle reminders do the timing while you keep reading, coding, writing, studying, or working at your desk.',
    },
    {
      title: 'Review your progress',
      description:
        'Use the stats view to see whether you are actually taking breaks and where your screen routine can improve.',
    },
  ],
  fitTitle: 'Is it the right break reminder for you?',
  fit: [
    {
      title: 'A good fit if you',
      points: [
        'ignore small notifications and want a break that fills the screen',
        'use a Mac and an iPhone and want one app for both',
        'want to see streaks and how many breaks you really take',
      ],
    },
    {
      title: 'Look at another app if you',
      points: [
        'want unlimited breaks for free: the free version stops at 3 a day',
        'have many calls without video: breaks only wait while a camera is on',
        'work on Windows or Linux: GlanceAway runs on Mac and iPhone only',
      ],
    },
  ],
  compareText: 'See how it compares with LookAway, Time Out, Intermission, and Stretchly',
  compareHref: '/apps/glanceaway/20-20-20-rule-app/#mac',
  privacyTitle: 'Private by design',
  privacyDescription:
    'GlanceAway keeps timer settings, session history, statistics, and reminder preferences on your device. After a cancelled session, an optional Tally survey may collect the answers you choose to submit, plus your email address if you choose to leave it for a reply. Purchase validation and privacy-focused product analytics may be handled by Apple, RevenueCat, and TelemetryDeck without advertising tracking.',
  finalCtaDescription:
    'Install the break reminder for Mac and iPhone from the App Store and start with a simple 20-20-20 rhythm.',
  faq: [
    {
      question: 'Does GlanceAway work as a break reminder on Mac?',
      answer:
        'Yes. On Mac, GlanceAway runs from the menu bar, shows a full-screen break overlay, warns you 30 seconds before a break, and holds breaks while your camera is in use. The same app also runs on iPhone.',
    },
    {
      question: 'Is GlanceAway free?',
      answer:
        'You can take 3 breaks a day for free. Unlimited breaks cost $9.99 a year or $24.99 once (US prices).',
    },
    {
      question: 'Can I skip a break?',
      answer:
        'Yes. Hold the skip button for 3 seconds. You can also snooze a break by 5 or 10 minutes from the heads-up, up to twice per break.',
    },
    {
      question: 'Which macOS version do I need?',
      answer: 'macOS 13 Ventura or later.',
    },
    {
      question: 'What is the 20-20-20 rule?',
      answer:
        'The 20-20-20 rule is a common screen-break habit: after about 20 minutes of screen time, look at something roughly 20 feet away for about 20 seconds.',
    },
    {
      question: 'What is an eye break timer app?',
      answer:
        'An eye break timer app reminds you to pause during long screen sessions, rest your eyes, and build a repeatable screen-break rhythm.',
    },
    {
      question: 'Does GlanceAway need an account?',
      answer:
        'No. GlanceAway is built as a lightweight utility without requiring an account for the core screen-break workflow.',
    },
  ],
};
