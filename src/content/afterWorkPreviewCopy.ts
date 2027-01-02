import type { SiteLocale } from '@/lib/siteLocale';

export type PreviewCopy = {
  nav: {
    links: { label: string; href: string }[];
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    prefix: string;
    highlight: string;
    suffix: string[];
    newsletterCta: string;
    newsletterLabel: string;
    cta: string;
    newsletterNote: string;
    appsNote: string;
    imageAlt: string;
  };
  apps: {
    title: string;
    viewAll: string;
  };
  afterWork: {
    homeTitle: string;
    homeDescription: string;
    eyebrow: string;
    title: string;
    description: string;
    expectations: string[];
    inputLabel: string;
    inputPlaceholder: string;
    submit: string;
    submitted: string;
    confirmationRequired: string;
    alreadySubscribed: string;
    consentSaving: string;
    consentRecorded: string;
    consentError: string;
    legalNotice: string;
    privacyLink: string;
    previewNote: string;
    helper: string;
    issue: string;
    galleryTitle: string;
    imageAlt: string;
    footer: string;
    galleryLabel: string;
    gallery: { image: string; alt: string; caption: string }[];
  };
  about: {
    title: string[];
    intro: string;
    apps: { slug: string; note: string }[];
    outro: string;
    cta: string;
    imageAlt: string;
  };
  blog: {
    title: string;
    viewAll: string;
  };
  contact: {
    title: string;
    openForm: string;
  };
  footer: {
    copyright: string;
    cookieSettings: string;
    privacy: string;
    imprint: string;
    setup: string;
    backToTop: string;
    homeCookies: string;
    homePrivacy: string;
    homeSetup: string;
  };
};

export const previewCopy: Record<SiteLocale, PreviewCopy> = {
  en: {
    nav: {
      links: [
        { label: 'Apps', href: '#preview-apps' },
        { label: 'Newsletter', href: '#preview-after-work' },
        { label: 'About', href: '#preview-about' },
        { label: 'Contact', href: '#preview-contact' },
      ],
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      prefix: 'I build',
      highlight: 'iOS apps',
      suffix: ['from 5', 'to 9.'],
      newsletterCta: 'Newsletter',
      newsletterLabel: 'Newsletter: subscribe',
      cta: 'My apps',
      newsletterNote: 'Follow along',
      appsNote: 'Take a peek',
      imageAlt: 'A warm late-night developer desk with a laptop',
    },
    apps: {
      title: 'My apps',
      viewAll: 'View all apps',
    },
    afterWork: {
      homeTitle: 'Notes on building apps',
      homeDescription: 'Once a week, kept short. New betas go here first.',
      eyebrow: 'George Valandis — Afterwork Newsletter',
      title: 'Notes from building apps after everyone else goes offline.',
      description: "A short weekly note about the apps I'm building, the decisions behind them, and what I learn along the way.",
      expectations: [
        "What I'm building and what I'm stuck on",
        "I'll share new betas here first",
        'Want to talk indie apps? Just hit reply',
      ],
      inputLabel: 'Email address',
      inputPlaceholder: 'you@your.email',
      submit: 'Subscribe',
      submitted: 'Thanks for signing up',
      confirmationRequired: 'Please confirm your email',
      alreadySubscribed: 'You are already subscribed. No further action is needed.',
      consentSaving: 'Saving…',
      consentRecorded: "If confirmation is needed, you'll get an email.",
      consentError: 'Something went wrong. Please try again.',
      legalNotice: 'By subscribing, you agree to receive the Afterwork Newsletter. You can unsubscribe at any time.',
      privacyLink: 'Privacy details',
      previewNote: 'After subscribing, check your inbox to confirm.',
      helper: 'One calm note per week. No noise.',
      issue: 'Issue 001',
      galleryTitle: 'Afterwork Newsletter',
      imageAlt: 'A late-night desk with a laptop, notebook, coffee and city lights',
      footer: 'Apps / Decisions / A calmer kind of progress',
      galleryLabel: 'Afterwork Newsletter preview',
      gallery: [
        {
          image: '/after-work-preview/newsletter-social-desk-01.webp',
          alt: 'A warm developer desk with a laptop, external monitor, code and a compact keyboard',
          caption: 'The work gets quieter. The ideas get clearer.',
        },
        {
          image: '/after-work-preview/newsletter-social-desk-02.webp',
          alt: 'A dark late-night coding desk with two glowing screens and a coffee cup',
          caption: 'Keep a little room for the next idea.',
        },
        {
          image: '/after-work-preview/newsletter-social-desk-03.webp',
          alt: 'A softly lit developer workstation with a laptop, monitor, notebook and coffee',
          caption: 'Make something worth coming back to.',
        },
      ],
    },
    about: {
      title: ["I'm George.", 'I make iOS apps after work.'],
      intro: "I have a full-time job. I started in 2023, and I'd never built an app before. Now I have 15 on the App Store.",
      apps: [
        { slug: 'moodflora', note: 'my first one' },
        { slug: 'flowa', note: 'first paid app' },
        { slug: 'perfect-day', note: 'Apple said no at first' },
      ],
      outro: 'Getting people to find them is still hard. I write about that every week in my newsletter.',
      cta: 'Follow along',
      imageAlt: 'George Valandis',
    },
    blog: {
      title: 'From the blog',
      viewAll: 'All posts',
    },
    contact: {
      title: 'Say hello',
      openForm: 'Write a message',
    },
    footer: {
      copyright: '© 2026 George Valandis.',
      cookieSettings: 'Cookie Information',
      privacy: 'Website Privacy & Cookies',
      imprint: 'Imprint',
      setup: 'My setup',
      backToTop: 'Back to top',
      homeCookies: 'Cookies',
      homePrivacy: 'Privacy',
      homeSetup: 'Setup',
    },
  },
  de: {
    nav: {
      links: [
        { label: 'Apps', href: '#preview-apps' },
        { label: 'Newsletter', href: '#preview-after-work' },
        { label: 'Über mich', href: '#preview-about' },
        { label: 'Kontakt', href: '#preview-contact' },
      ],
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
    },
    hero: {
      prefix: 'Ich baue',
      highlight: 'iOS-Apps',
      suffix: ['von 17 bis', '21 Uhr.'],
      newsletterCta: 'Newsletter',
      newsletterLabel: 'Newsletter abonnieren',
      cta: 'Meine Apps',
      newsletterNote: 'Lies mit',
      appsNote: 'Schau mal rein',
      imageAlt: 'Ein warmer Entwicklerarbeitsplatz am späten Abend mit Laptop',
    },
    apps: {
      title: 'Meine Apps',
      viewAll: 'Alle Apps ansehen',
    },
    afterWork: {
      homeTitle: 'Notizen vom App-Bauen',
      homeDescription: 'Einmal pro Woche, kurz. Neue Betas zuerst hier.',
      eyebrow: 'George Valandis — Afterwork-Newsletter',
      title: 'Notizen vom App-Bauen, nachdem alle anderen offline gegangen sind.',
      description: 'Eine kurze wöchentliche Notiz über die Apps, die ich baue, die Entscheidungen dahinter und das, was ich dabei lerne.',
      expectations: [
        'Was ich baue und woran ich gerade hänge',
        'Neue Betas teile ich zuerst hier',
        'Fragen zu Indie-Apps? Schreib mir einfach',
      ],
      inputLabel: 'E-Mail-Adresse',
      inputPlaceholder: 'du@deine.email',
      submit: 'Abonnieren',
      submitted: 'Danke für deine Anmeldung',
      confirmationRequired: 'Bitte bestätige deine E-Mail-Adresse',
      alreadySubscribed: 'Du bist bereits angemeldet. Es ist nichts weiter nötig.',
      consentSaving: 'Wird gespeichert …',
      consentRecorded: 'Falls eine Bestätigung nötig ist, bekommst du eine E-Mail.',
      consentError: 'Das hat nicht geklappt. Bitte versuche es erneut.',
      legalNotice: 'Mit deiner Anmeldung stimmst du dem Afterwork-Newsletter zu. Du kannst dich jederzeit abmelden.',
      privacyLink: 'Datenschutz',
      previewNote: 'Nach der Anmeldung erhältst du eine E-Mail zur Bestätigung.',
      helper: 'Eine ruhige Notiz pro Woche. Kein Rauschen.',
      issue: 'Ausgabe 001',
      galleryTitle: 'Afterwork-Newsletter',
      imageAlt: 'Ein nächtlicher Schreibtisch mit Laptop, Notizbuch, Kaffee und Stadtlichtern',
      footer: 'Apps / Entscheidungen / Ein ruhigerer Fortschritt',
      galleryLabel: 'Afterwork-Newsletter-Vorschau',
      gallery: [
        {
          image: '/after-work-preview/newsletter-social-desk-01.webp',
          alt: 'Warm beleuchteter Entwickler-Schreibtisch mit Laptop, Monitor, Code und kompakter Tastatur',
          caption: 'Die Arbeit wird ruhiger. Die Ideen werden klarer.',
        },
        {
          image: '/after-work-preview/newsletter-social-desk-02.webp',
          alt: 'Dunkler nächtlicher Coding-Schreibtisch mit zwei leuchtenden Bildschirmen und einer Tasse Kaffee',
          caption: 'Lass ein wenig Raum für die nächste Idee.',
        },
        {
          image: '/after-work-preview/newsletter-social-desk-03.webp',
          alt: 'Weich beleuchteter Entwickler-Arbeitsplatz mit Laptop, Monitor, Notizbuch und Kaffee',
          caption: 'Baue etwas, zu dem du gern zurückkehrst.',
        },
      ],
    },
    about: {
      title: ['Ich bin George.', 'Abends baue ich iOS-\u2060Apps.'],
      intro: 'Ich habe einen Vollzeitjob. Angefangen habe ich 2023, davor hatte ich noch nie eine App gebaut. Inzwischen sind 15 im App Store.',
      apps: [
        { slug: 'moodflora', note: 'meine erste' },
        { slug: 'flowa', note: 'erste Bezahl-\u2060App' },
        { slug: 'perfect-day', note: 'Apple sagte erst Nein' },
      ],
      outro: 'Dass Leute sie auch finden, ist immer noch schwer. Darüber schreibe ich jede Woche in meinem Newsletter.',
      cta: 'Lies mit',
      imageAlt: 'George Valandis',
    },
    blog: {
      title: 'Aus dem Blog',
      viewAll: 'Alle Beiträge',
    },
    contact: {
      title: 'Schreib mir',
      openForm: 'Nachricht schreiben',
    },
    footer: {
      copyright: '© 2026 George Valandis.',
      cookieSettings: 'Cookie-Information',
      privacy: 'Datenschutz & Cookies',
      imprint: 'Impressum',
      setup: 'Mein Setup',
      backToTop: 'Nach oben',
      homeCookies: 'Cookies',
      homePrivacy: 'Datenschutz',
      homeSetup: 'Setup',
    },
  },
};
