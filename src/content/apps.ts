export type AppEntry = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  platforms: readonly ('iOS' | 'macOS' | 'Android')[];
  tags: readonly string[];
  gradient: string;
  accentBorder: string;
  appStoreLink?: string;
  websitePath?: string;
  showInAppsSection?: boolean;
  logo: string;
  legal: {
    termsPath: string;
    privacyPath: string;
  };
};

const baseApps = [
  {
    slug: 'flowa',
    title: 'Flowa',
    subtitle: 'Understand Your Cycle, Empower Your Health',
    description:
      'Tracking the female cycle for better understanding and health insights. My first paid app on the App Store.',
    platforms: ['iOS', 'Android'],
    tags: ['Swift', 'SwiftUI', 'HealthKit', 'Paid'],
    gradient: 'from-pink-500/20 to-rose-500/20',
    accentBorder: 'group-hover:border-pink-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/menstrual-calendar-flowa/id6738320165?uo=4',
    websitePath: '/apps/flowa/',
    logo: '/apps/flowa-icon.jpg',
  },
  {
    slug: 'flower',
    title: 'Flower',
    subtitle: 'Monthly Cycle, Mood & Self-Care Tracker',
    description:
      'A calm Android period tracker for cycle dates, ovulation markers, mood, symptoms, notes, and gentle daily recommendations.',
    platforms: ['Android'],
    tags: ['Kotlin', 'Jetpack Compose', 'Health', 'Cycle Tracking'],
    gradient: 'from-rose-500/20 to-violet-500/20',
    accentBorder: 'group-hover:border-rose-400/40',
    websitePath: '/apps/flower/',
    showInAppsSection: false,
    logo: '/apps/flower-icon.png',
  },
  {
    slug: 'moodflora',
    title: 'MoodFlora',
    subtitle: 'Track Your Moods, Grow Your Well-Being',
    description:
      'A calm mood tracker and journal for daily reflections, mood patterns, suggestions, and local-first emotional self-tracking.',
    platforms: ['iOS', 'Android'],
    tags: ['Swift', 'SwiftUI', 'Journal', 'Free'],
    gradient: 'from-emerald-500/20 to-teal-500/20',
    accentBorder: 'group-hover:border-emerald-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/mood-tracker-moodflora/id6477776787?uo=4',
    websitePath: '/apps/moodflora/',
    logo: '/apps/moodflora-icon.png',
  },
  {
    slug: 'my-grain-tracker',
    title: 'My Grain Tracker',
    subtitle: 'Track Migraine Episodes and Notice Patterns',
    description:
      'A private migraine tracker for logging attacks, symptoms, intensity, notes, and patterns over time.',
    platforms: ['iOS', 'Android'],
    tags: ['Swift', 'SwiftUI', 'Health', 'Migraine', 'Premium'],
    gradient: 'from-indigo-500/20 to-cyan-500/20',
    accentBorder: 'group-hover:border-indigo-400/40',
    appStoreLink: 'https://apps.apple.com/us/app/id6768293129?uo=4',
    websitePath: '/apps/my-grain-tracker/',
    logo: '/apps/my-grain-tracker-icon.png',
  },
  {
    slug: 'glanceaway',
    title: 'GlanceAway',
    subtitle: 'Your Gentle Reminder to Protect Your Eyes',
    description:
      'A gentle reminder app that helps you protect your eyes by encouraging regular screen breaks throughout the day.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Notifications', 'Health'],
    gradient: 'from-sky-500/20 to-blue-500/20',
    accentBorder: 'group-hover:border-sky-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/eye-break-glanceaway/id6751297230?uo=4',
    websitePath: '/apps/glanceaway/',
    logo: '/apps/glanceaway-app-icon.png',
  },
  {
    slug: 'perfect-day',
    title: 'Perfect Day',
    subtitle: 'Daily Streaks & Routines',
    description:
      'A clean habit tracker for daily routines, weekly progress, reminders, streaks, widgets, and small visual wins.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Habits', 'Streaks', 'Widgets'],
    gradient: 'from-amber-500/20 to-orange-500/20',
    accentBorder: 'group-hover:border-amber-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/habit-day-tracker-perfectday/id6741456646?uo=4',
    websitePath: '/apps/perfect-day/',
    logo: '/apps/perfect-day-icon.png',
  },
  {
    slug: 'frokus',
    title: 'Frokus',
    subtitle: 'Focus Better with Pomodoro Sessions',
    description:
      'A simple Pomodoro focus timer for clear work sessions, intentional breaks, and a calmer way to get started.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Pomodoro', 'Focus'],
    gradient: 'from-blue-500/20 to-cyan-500/20',
    accentBorder: 'group-hover:border-blue-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/frokus-focus-timer/id6737744446?uo=4',
    websitePath: '/apps/frokus/',
    logo: '/apps/frokus-icon.jpg',
  },
  {
    slug: 'savetap',
    title: 'SaveTap',
    subtitle: 'Turn Daily Choices into Real Savings',
    description:
      'Track your daily spending choices and see how small savings add up over time. Simple, motivating, effective.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Finance', 'Savings'],
    gradient: 'from-green-500/20 to-emerald-500/20',
    accentBorder: 'group-hover:border-green-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/savings-tracker-savetap/id6752865110?uo=4',
    websitePath: '/apps/savetap/',
    logo: '/apps/savetap-icon.png',
  },
  {
    slug: 'ring-sizer',
    title: 'Ring Sizer',
    subtitle: 'Measure & Convert Ring Sizes',
    description:
      'Find, convert and save ring sizes before buying rings online. Measure an existing ring, convert US, EU and UK sizes, and keep practical size notes per finger.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Shopping', 'Jewelry', 'Premium'],
    gradient: 'from-amber-500/20 to-cyan-500/20',
    accentBorder: 'group-hover:border-amber-400/40',
    appStoreLink: 'https://apps.apple.com/us/app/ring-sizer-size-finder/id6770491791?uo=4',
    websitePath: '/apps/ring-sizer/',
    logo: '/apps/ring-sizer-icon.png',
  },
  {
    slug: 'quitergy',
    title: 'QuitERGY',
    subtitle: 'Energy Drink & Caffeine Log',
    description:
      'A mindful drink counter for logging energy drinks, setting limits, and building healthier caffeine habits at your own pace.',
    platforms: ['iOS', 'macOS'],
    tags: ['Swift', 'SwiftUI', 'Health', 'Caffeine'],
    gradient: 'from-violet-500/20 to-fuchsia-500/20',
    accentBorder: 'group-hover:border-violet-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/quit-energy-drinks-quitergy/id6754967219?uo=4',
    websitePath: '/apps/quitergy/',
    logo: '/apps/quitergy-icon.png',
  },
  {
    slug: 'axlo',
    title: 'Axlo',
    subtitle: 'A cozy virtual axolotl companion',
    description:
      'A calm aquarium app with a charming animated axolotl, gentle touch interactions, and widgets for quiet little breaks.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Widget', 'Virtual Pet'],
    gradient: 'from-cyan-500/20 to-pink-500/20',
    accentBorder: 'group-hover:border-cyan-400/40',
    appStoreLink: 'https://apps.apple.com/us/app/axlo/id6763662101?uo=4',
    websitePath: '/apps/axlo/',
    logo: '/apps/axlo-icon.png',
  },
  {
    slug: 'trexlo',
    title: 'T-Rexlo',
    subtitle: 'A cozy virtual T-Rex companion',
    description:
      'Raise a tiny land-dwelling T-Rex with feeding, play, sleep, care scores, and cozy widgets for quick daily breaks.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Widget', 'Virtual Pet'],
    gradient: 'from-emerald-500/20 to-amber-500/20',
    accentBorder: 'group-hover:border-emerald-400/40',
    appStoreLink: 'https://apps.apple.com/us/app/t-rexlo/id6763680324?uo=4',
    websitePath: '/apps/trexlo/',
    logo: '/apps/trexlo-icon.png',
  },
  {
    slug: 'store-reviews',
    title: 'Store Reviews',
    subtitle: 'One Inbox for Your App Store Reviews',
    description:
      'A focused review inbox for App Store Connect that pulls feedback across apps into one place with local notes, triage, and lightweight analytics.',
    platforms: ['iOS', 'macOS'],
    tags: ['Swift', 'SwiftUI', 'Developer Tools'],
    gradient: 'from-amber-500/20 to-orange-500/20',
    accentBorder: 'group-hover:border-amber-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/store-reviews-inbox/id6761007440?uo=4',
    websitePath: '/apps/store-reviews/',
    logo: '/apps/store-reviews-icon.png',
  },
  {
    slug: 'medimemo',
    title: 'MediMemo',
    subtitle: 'Medication reminders with an optional lifetime unlock',
    description:
      'A calm medication reminder app for daily doses, pharmacy pickup planning, and local adherence check-ins with a free tier and one-time premium unlock.',
    platforms: ['iOS', 'Android'],
    tags: ['Swift', 'SwiftUI', 'Health', 'Medication', 'Lifetime'],
    gradient: 'from-emerald-500/20 to-cyan-500/20',
    accentBorder: 'group-hover:border-emerald-500/40',
    appStoreLink: 'https://apps.apple.com/app/id6761365488',
    websitePath: '/apps/medimemo/',
    logo: '/apps/medimemo-icon.png',
  },
  {
    slug: 'notebuddy',
    title: 'NoteBuddy',
    subtitle: 'Cute Love Notes & Drawings',
    description:
      'A playful iPhone app for sending tiny love messages, hand-drawn notes, and soft daily thoughts to one favorite person.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Widget', 'CloudKit', 'Love Notes'],
    gradient: 'from-sky-500/20 to-rose-500/20',
    accentBorder: 'group-hover:border-sky-400/40',
    websitePath: '/apps/notebuddy/',
    logo: '/apps/notebuddy-icon.png',
  },
  {
    slug: 'lifechron',
    title: 'LifeChron',
    subtitle: 'See Your Life in Years, Months, Weeks, and Days',
    description:
      'A reflective time tracker that turns your life into perspective with clear countdowns, milestones, and a premium lifetime unlock.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Time', 'Perspective'],
    gradient: 'from-orange-500/20 to-red-500/20',
    accentBorder: 'group-hover:border-orange-500/40',
    appStoreLink: 'https://apps.apple.com/us/app/life-time-tracker-lifechron/id6760122665?uo=4',
    websitePath: '/apps/lifechron/',
    logo: '/apps/lifechron-icon.png',
  },
  {
    slug: 'nightlock',
    title: 'NightLock',
    subtitle: 'Stop accidental scrolling after 10:30 PM',
    description:
      'A focused bedtime blocker that adds one deliberate pause before your late-night scroll apps open, then shows the slips the next morning.',
    platforms: ['iOS', 'Android'],
    tags: ['Swift', 'SwiftUI', 'Sleep', 'Digital Wellbeing'],
    gradient: 'from-indigo-500/20 to-amber-500/20',
    accentBorder: 'group-hover:border-indigo-400/40',
    appStoreLink: 'https://apps.apple.com/us/app/nightlock-stop-scrolling/id6762050966?uo=4',
    websitePath: '/apps/nightlock/',
    logo: '/apps/nightlock-icon.png',
  },
  {
    slug: 'darts-scorekeeper',
    title: 'Darts Scorekeeper',
    subtitle: 'Dart Scoreboard & 501 Scorer',
    description:
      'A focused iPhone scorer for 301 and 501 darts matches with quick visit entry, bust handling, checkout hints, undo, and match stats.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Sports', 'Scorekeeper', 'Lifetime'],
    gradient: 'from-emerald-500/20 to-red-500/20',
    accentBorder: 'group-hover:border-emerald-400/40',
    appStoreLink: 'https://apps.apple.com/us/app/darts-scorekeeper-scorer/id6773748563?uo=4',
    websitePath: '/apps/darts-scorekeeper/',
    logo: '/apps/darts-scorekeeper-icon.png',
  },
  {
    slug: 'padel-scorekeeper',
    title: 'Padel Scorekeeper',
    subtitle: 'Fast Padel Scoreboard for Doubles Matches',
    description:
      'A focused iPhone scoreboard for Padel doubles with clear 15–30–40 scoring, games, sets, tie-breaks, serve tracking, undo, and clean result sharing.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI', 'Sports', 'Padel', 'Monthly', 'Lifetime'],
    gradient: 'from-emerald-500/20 to-cyan-500/20',
    accentBorder: 'group-hover:border-emerald-400/40',
    websitePath: '/apps/padel-scorekeeper/',
    logo: '/apps/padel-scorekeeper-icon.png',
  },
  {
    slug: 'topf-budget',
    title: 'Topf Budget',
    subtitle: 'Monthly budget, made clear',
    description:
      'A playful local-first budget app for four editable spending pots, clear limit bars, and simple month-to-month progress.',
    platforms: ['iOS', 'Android'],
    tags: ['React Native', 'Expo', 'Budget', 'CSV Import', 'Local-first'],
    gradient: 'from-orange-500/20 to-emerald-500/20',
    accentBorder: 'group-hover:border-orange-400/40',
    websitePath: '/apps/topf-budget/',
    logo: '/apps/topf-budget-icon.png',
  },
  {
    slug: 'one-sentence',
    title: 'One Sentence',
    subtitle: 'A quiet daily journal for one meaningful thought',
    description:
      'A minimalist local-first journal for writing or dictating one sentence, choosing a mood, and keeping small moments close.',
    platforms: ['iOS', 'Android'],
    tags: ['React Native', 'Expo', 'Journal', 'Local-first', 'Dictation'],
    gradient: 'from-[#ead8cb]/30 to-[#f7f2e9]/30',
    accentBorder: 'group-hover:border-[#c4674a]/40',
    websitePath: '/apps/one-sentence/',
    logo: '/apps/one-sentence-icon.png',
  },
  {
    slug: 'quietride',
    title: 'QuietRide',
    subtitle: 'The quiet car game for family road trips',
    description:
      'A calm car game for families: the phone measures loudness on the device, calm rounds fill a shared star jar, and no audio is saved or sent.',
    platforms: ['iOS'],
    tags: ['React Native', 'Expo', 'Family', 'Game', 'Local-first'],
    gradient: 'from-indigo-500/20 to-amber-500/20',
    accentBorder: 'group-hover:border-indigo-400/40',
    websitePath: '/apps/quietride/',
    showInAppsSection: false,
    logo: '/apps/quietride-icon.png',
  },
  // app-fabrik:begin kennzeichen
  {
    slug: 'kennzeichen',
    title: 'Kennzeichensammler: Familie',
    subtitle: 'Kennzeichen sammeln & raten',
    description:
      'Das Kennzeichen-Spiel für die ganze Familie: Sammelt auf jeder Autofahrt gemeinsam Kennzeichen aus ganz Deutschland und ratet, woher sie kommen.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI'],
    gradient: 'from-[#f1b79f]/30 to-[#f9dfd4]/30',
    accentBorder: 'group-hover:border-[#e0602a]/40',
    websitePath: '/apps/kennzeichen/',
    logo: '/apps/kennzeichen-icon.png',
  },
  // app-fabrik:end kennzeichen
  // app-fabrik:begin perfect75
  {
    slug: 'perfect75',
    title: 'Perfect75',
    subtitle: '75 day challenge tracker, Strict or Soft',
    description:
      'Perfect75 tracks your 75 day challenge as one sentence you fill in by tapping. Strict or Soft rules, no account, and nothing resets silently at midnight.',
    platforms: ['iOS'],
    tags: ['Swift', 'SwiftUI'],
    gradient: 'from-[#f1b79f]/30 to-[#f9dfd4]/30',
    accentBorder: 'group-hover:border-[#e0602a]/40',
    websitePath: '/apps/perfect75/',
    logo: '/apps/perfect75-icon.png',
  },
  // app-fabrik:end perfect75
  {
    slug: 'swush',
    title: 'Swush',
    subtitle: 'Dictation and agent results for your Mac',
    description:
      'A Mac app for dictation anywhere, a shooting-star confirmation where your text lands, and a calm stack of results from AI agents such as Claude Code.',
    platforms: ['macOS'],
    tags: ['Swift', 'SwiftUI', 'macOS', 'Dictation', 'Local-first'],
    gradient: 'from-[#d97857]/30 to-[#1c1c1a]/30',
    accentBorder: 'group-hover:border-[#d97857]/40',
    showInAppsSection: false,
    logo: '/apps/swush-icon.png',
  },
] as const;

export const apps: AppEntry[] = baseApps.map((app) => ({
  ...app,
  legal: {
    termsPath: `/apps/${app.slug}/terms-and-conditions/`,
    privacyPath: `/apps/${app.slug}/privacy-statement/`,
  },
}));

export const appSlugs = apps.map((app) => app.slug);

export function getAppBySlug(slug: string) {
  return apps.find((app) => app.slug === slug);
}
