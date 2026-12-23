/** Every visible string of the GlanceAway product page, per language. */
export type GlanceAwayLandingCopy = {
  metaTitle: string;
  metaDescription: string;
  /** Label of the language menu button, for screen readers. */
  languageLabel: string;
  hero: {
    headline: string;
    intro: string;
    /** Parts separated by " · " never break inside. */
    fact: string;
    download: string;
    storeCta: string;
    tryBreak: string;
    tryAnother: string;
    afterBreak: string;
    getApp: string;
    breakTitle: string;
    breakHint: string;
    endBreak: string;
    breakStarted: string;
    phoneAlt: string;
  };
  control: {
    title: string;
    body: string;
    headsUpAlt: string;
    breakAlt: string;
    caption: string;
  };
  mac: {
    title: string;
    body: string;
    link: string;
    imageAlt: string;
  };
  moments: {
    title: string;
    /** Same order as the screenshots: timer, settings, statistics. */
    items: readonly { title: string; alt: string }[];
  };
  pricing: {
    title: string;
    /** **Bold** marks the prices. */
    price: string;
    privacy: string;
    privacyLink: string;
  };
  faqTitle: string;
  faq: readonly { question: string; answer: string }[];
  final: {
    title: string;
    body: string;
  };
  footer: {
    websitePrivacy: string;
    appPrivacy: string;
    terms: string;
    imprint: string;
  };
};
