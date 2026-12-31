'use client';

import { apps } from '@/content/apps';
import { previewCopy } from '@/content/afterWorkPreviewCopy';
import { blogPosts } from '@/content/blogPosts';
import { formatBlogPostDate, germanBlogPostTranslations } from '@/content/blogPostTranslations';
import { localizedPath, type SiteLocale } from '@/lib/siteLocale';
import CalmContactForm from '@/components/CalmContactForm';
import { OPEN_COOKIE_SETTINGS_EVENT } from '@/components/CookieConsent';
import { Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const featuredApps = ['glanceaway', 'flowa', 'moodflora', 'my-grain-tracker', 'frokus', 'darts-scorekeeper']
  .map((slug) => apps.find((app) => app.slug === slug))
  .filter((app) => app !== undefined);
type NewsletterConsentState = 'idle' | 'recording' | 'recorded' | 'error';
type NewsletterSubmissionState = 'idle' | 'submitting' | 'success_pending';

type MailerLiteSubmissionResponse = {
  success?: boolean;
};

type NewsletterSubscribeResponse = {
  ok?: boolean;
};

function getAppIconPath(logo: string) {
  const filename = logo.split('/').pop();
  return filename ? `/after-work-preview/app-icons/${filename.replace(/\.[^.]+$/, '.webp')}` : logo;
}

function parseMailerLiteSubmissionResponse(rawResponse: string): MailerLiteSubmissionResponse | null {
  const trimmedResponse = rawResponse.trim();
  if (!trimmedResponse) return null;

  try {
    const parsed = JSON.parse(trimmedResponse) as unknown;
    return parsed && typeof parsed === 'object' ? parsed as MailerLiteSubmissionResponse : null;
  } catch {
    const jsonpMatch = trimmedResponse.match(/^[\w$.]+\(([\s\S]*)\);?$/);
    if (!jsonpMatch) return null;

    try {
      const parsed = JSON.parse(jsonpMatch[1]) as unknown;
      return parsed && typeof parsed === 'object' ? parsed as MailerLiteSubmissionResponse : null;
    } catch {
      return null;
    }
  }
}

async function submitMailerLiteForm(form: HTMLFormElement): Promise<void> {
  const action = form.getAttribute('action');
  if (!action) {
    throw new Error('newsletter_provider_action_missing');
  }

  const method = (form.getAttribute('method') || 'POST').toUpperCase();
  if (method !== 'POST') {
    throw new Error('newsletter_provider_method_invalid');
  }

  const formData = new FormData(form);
  formData.set('ml-submit', '1');
  if (formData.has('anticsrf')) {
    formData.set('anticsrf', 'true');
  }

  const response = await fetch(action, {
    method,
    body: formData,
    credentials: 'omit',
    mode: 'cors',
  });
  const result = parseMailerLiteSubmissionResponse(await response.text());

  if (!response.ok || result?.success !== true) {
    throw new Error('newsletter_provider_submission_failed');
  }
}

export default function AfterWorkHomepagePreview({ locale }: { locale: SiteLocale }) {
  const copy = previewCopy[locale];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [newsletterConsentState, setNewsletterConsentState] = useState<NewsletterConsentState>('idle');
  const [newsletterSubmissionState, setNewsletterSubmissionState] = useState<NewsletterSubmissionState>('idle');

  useEffect(() => {
    // Own form only: no MailerLite script is loaded. The form posts the same fields as
    // MailerLite's embed to the form endpoint, so the form's double opt-in and group still apply.
    const form = document.querySelector<HTMLFormElement>('.preview-newsletter-form form.preview-newsletter-fallback');
    if (!form) return;

    let recordedEmail: string | null = null;
    let isActive = true;
    let submissionPending = false;

    const submitHandler = (event: Event) => {
      const emailInput = form.querySelector<HTMLInputElement>('input[type="email"]');
      const email = emailInput?.value.trim() ?? '';

      if (!email || !emailInput?.checkValidity()) return;

      event.preventDefault();
      if (submissionPending || recordedEmail === email) return;

      submissionPending = true;
      setNewsletterConsentState('recording');
      setNewsletterSubmissionState('submitting');

      const submissionId = typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

      void fetch('/newsletter/subscribe.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          email,
          consent: true,
          method: 'subscribe_button',
          submissionId,
          locale,
        }),
      })
        .then(async (response) => {
          const result = (await response.json().catch(() => null)) as NewsletterSubscribeResponse | null;
          if (!response.ok || !result || result.ok !== true) throw new Error('newsletter_consent_failed');
        })
        .then(async () => {
          // Always hand over to MailerLite: a local status can be stale (deleted or
          // unsubscribed contacts), and skipping would reveal whether an address is subscribed.
          await submitMailerLiteForm(form);

          submissionPending = false;
          if (!isActive) return;
          recordedEmail = email;
          setNewsletterConsentState('recorded');
          setNewsletterSubmissionState('success_pending');
        })
        .catch(() => {
          submissionPending = false;
          if (!isActive) return;
          setNewsletterConsentState('error');
          setNewsletterSubmissionState('idle');
        });
    };

    form.addEventListener('submit', submitHandler);

    return () => {
      isActive = false;
      form.removeEventListener('submit', submitHandler);
    };
  }, [locale]);

  const newsletterHasSubmitted = newsletterSubmissionState === 'success_pending';

  const latestPosts = blogPosts.slice(0, 2).map((post) => ({
    ...post,
    title: locale === 'de' ? germanBlogPostTranslations[post.slug]?.title ?? post.title : post.title,
  }));

  const languageLink = {
    href: locale === 'de' ? '/' : '/de/',
    hrefLang: locale === 'de' ? 'en' : 'de',
    lang: locale === 'de' ? 'en' : 'de',
  };

  return (
    <main className="calm-home min-h-screen overflow-clip bg-[#050a13] text-[17px] leading-[1.55] text-[#f7f3ec]">
      <style>{`
        .calm-home .calm-wrap { width: min(1080px, 100% - 48px); margin-inline: auto; }
        .calm-home h2 { font-size: 30px; line-height: 1.15; letter-spacing: -0.03em; font-weight: 680; text-wrap: balance; }
        .calm-home section[id] { scroll-margin-top: 0; }
        .calm-home a:focus-visible, .calm-home button:focus-visible, .calm-home input:focus-visible, .calm-home textarea:focus-visible {
          outline: 2px solid #ff9b59; outline-offset: 4px;
        }

        .calm-hero { position: relative; height: clamp(720px, 100svh, 860px); overflow: hidden; }
        .calm-hero-photo { position: absolute; inset: auto 0 0; height: 500px; overflow: hidden; }
        .calm-hero-photo img { position: absolute; height: 660px; width: auto; max-width: none; left: calc(100vw - 965px); top: -120px; }
        .calm-hero-photo::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(#050a13 0, #050a13e6 22%, #050a1300 52%, #050a1300 80%, #050a13 100%);
        }

        .calm-apps {
          background: radial-gradient(ellipse 90% 46% at 50% 56%, #5a2a12 0, #24150f 55%, #050a13 100%);
        }

        .calm-pill {
          display: inline-flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px;
          border: 0; border-radius: 27px; background: #ff8a3d; color: #1a0f06; font-size: 16px; font-weight: 650;
          cursor: pointer; transition: background-color 150ms;
        }
        .calm-pill:hover { background: #ff9b59; }
        .calm-pill-quiet { border: 1px solid #f7f3ec66; background: #050a13d9; color: #f7f3ec; }
        .calm-pill-quiet:hover { background: #1d2431; }
        .calm-hero-actions {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr)); gap: 12px;
          width: 100%; max-width: 400px;
        }
        .calm-hero-actions .calm-pill { padding: 0 12px; text-align: center; }
        .calm-pill:disabled { cursor: default; opacity: 0.7; }

        .calm-link { color: #ff9b59; font-weight: 550; text-underline-offset: 4px; }
        .calm-link:hover { text-decoration: underline; }

        .preview-newsletter-fallback { display: flex; flex-direction: column; gap: 12px; }
        .preview-newsletter-fallback input[type='email'] {
          flex: 1; min-width: 0; min-height: 54px; padding: 0 24px; border: 1px solid #6b7382; border-radius: 27px;
          background: #171e2b; color: #f7f3ec; font: inherit;
        }
        .preview-newsletter-fallback input::placeholder { color: #9aa1ae; opacity: 1; }

        @media (min-width: 600px) {
          .calm-hero-photo { height: 640px; }
          .calm-hero-photo img { height: 900px; left: calc(100vw - 1322px); top: -230px; }
          .preview-newsletter-fallback { flex-direction: row; }
        }

        @media (min-width: 768px) {
          .calm-apps {
            background: radial-gradient(ellipse 46% 50% at 74% 50%, #5a2a12 0, #24150f 55%, #050a13 100%);
          }
        }

        @media (min-width: 1024px) {
          .calm-home h2 { font-size: 42px; }
          .calm-hero { height: clamp(680px, 100svh, 900px); }
          .calm-hero-photo { left: auto; width: 900px; height: 900px; }
          .calm-hero-photo img { left: -425px; top: 0; }
          .calm-hero-photo::after {
            background:
              linear-gradient(90deg, #050a13 0, #050a1300 48%),
              linear-gradient(#050a13 5%, #050a13b0 32%, #050a1300 52%, #050a1300 80%, #050a13 100%);
          }
        }
      `}</style>

      <header className="absolute inset-x-0 top-0 z-50">
        <div className="calm-wrap flex h-[76px] items-center justify-between lg:h-[92px]">
          <a href="#preview-home" className="text-[19px] font-[650] tracking-[-0.02em]">
            george<span className="text-[#ff8a3d]">.</span>valandis
          </a>
          <nav aria-label={locale === 'de' ? 'Hauptmenü' : 'Main menu'} className="ml-auto hidden gap-9 text-[15px] text-[#c3c7cf] lg:flex">
            {copy.nav.links.map((item) => (
              <a key={item.href} href={item.href} className="py-2 transition-colors hover:text-white">{item.label}</a>
            ))}
          </nav>
          <Link
            {...languageLink}
            aria-label={locale === 'de' ? 'English' : 'Deutsch'}
            className="ml-auto mr-3 inline-flex h-11 min-w-11 items-center justify-center text-[15px] font-semibold text-[#c3c7cf] transition-colors hover:text-white lg:ml-9 lg:mr-0 lg:min-w-0"
          >
            {locale === 'de' ? 'EN' : 'DE'}
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="calm-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="relative -mr-[11px] h-11 w-11 lg:hidden"
          >
            <span aria-hidden="true" className={`absolute left-[11px] h-0.5 w-[22px] bg-current transition-all ${isMenuOpen ? 'top-[21px] rotate-45' : 'top-[17px]'}`} />
            <span aria-hidden="true" className={`absolute left-[11px] h-0.5 w-[22px] bg-current transition-all ${isMenuOpen ? 'top-[21px] -rotate-45' : 'top-[25px]'}`} />
          </button>
        </div>
        {isMenuOpen ? (
          <nav id="calm-menu" aria-label={locale === 'de' ? 'Hauptmenü' : 'Main menu'} className="h-[calc(100svh-76px)] overflow-y-auto bg-[#050a13] pt-6 lg:hidden">
            <div className="calm-wrap flex flex-col">
              {copy.nav.links.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)} className="py-3 text-[22px] font-semibold">
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <section id="preview-home" className="calm-hero">
        <div className="calm-hero-photo">
          <Image src="/after-work-preview/hero-desk.webp" alt={copy.hero.imageAlt} width={1672} height={941} priority />
        </div>
        <div className="calm-wrap relative z-10 pt-[122px] lg:flex lg:h-full lg:flex-col lg:items-start lg:justify-center lg:pt-0">
          <h1 className="text-[min(44px,11.2vw)] font-bold leading-[1.06] tracking-[-0.04em] lg:text-[76px]">
            {copy.hero.prefix} <span className="whitespace-nowrap text-[#ff8a3d]">{copy.hero.highlight}</span>
            <br />
            <span className="whitespace-nowrap">{copy.hero.suffix[0]}</span>{' '}
            <span className="whitespace-nowrap">{copy.hero.suffix[1]}</span>
          </h1>
          <p className="mt-[18px] text-balance text-[18px] text-[#b4b9c4] lg:text-[21px]">{copy.hero.description}</p>
          <div className="calm-hero-actions mt-[30px]">
            <a href="#preview-after-work" aria-label={copy.hero.newsletterLabel} className="calm-pill">{copy.hero.newsletterCta}</a>
            <a href="#preview-apps" className="calm-pill calm-pill-quiet">{copy.hero.cta}</a>
          </div>
        </div>
      </section>

      <section id="preview-apps" className="calm-apps py-[84px] md:py-28 lg:py-32">
        <div className="calm-wrap md:flex md:items-center md:justify-between">
          <h2 className="md:hidden">{copy.apps.title}</h2>
          <div className="hidden md:block">
            <h2>{copy.apps.title}</h2>
            <Link href="/apps/" className="calm-link mt-6 inline-block">{copy.apps.viewAll}</Link>
          </div>
          <ul aria-label={copy.apps.title} className="mx-auto mt-10 grid max-w-[420px] grid-cols-[repeat(3,minmax(0,92px))] justify-between gap-y-[26px] md:m-0 md:max-w-none md:grid-cols-[repeat(3,132px)] md:gap-x-7 md:gap-y-9">
            {featuredApps.map((app) => (
              <li key={app.slug}>
                <Link href={app.websitePath ?? '/apps/'} className="group block text-center text-[13px] leading-[1.3] text-[#c9ccd3] transition-colors hover:text-white md:text-[15px]">
                  <Image
                    src={getAppIconPath(app.logo)}
                    alt=""
                    width={120}
                    height={120}
                    className="mx-auto mb-[11px] aspect-square w-full max-w-[92px] rounded-[22px] object-cover md:max-w-[120px] md:rounded-[28px]"
                  />
                  {app.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/apps/" className="calm-link mt-10 inline-block md:hidden">{copy.apps.viewAll}</Link>
        </div>
      </section>

      <section id="preview-after-work" className="bg-[#0b111c] py-[84px] lg:py-32">
        <div className="calm-wrap">
          <h2>{copy.afterWork.homeTitle}</h2>
          <p className="mt-3.5 text-[#b4b9c4]">{copy.afterWork.homeDescription}</p>
          <div className="preview-newsletter-form mt-7 max-w-[500px]" aria-busy={newsletterSubmissionState === 'submitting'}>
            {newsletterHasSubmitted ? (
              <div className="flex items-start gap-3" role="status" aria-live="polite">
                <Check aria-hidden="true" size={22} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#ff8a3d]" />
                <span>
                  <span className="block font-semibold">{copy.afterWork.submitted}</span>
                  <span className="mt-1 block text-[15px] text-[#b4b9c4]">{copy.afterWork.consentRecorded}</span>
                </span>
              </div>
            ) : (
              <>
                <form
                  className="preview-newsletter-fallback"
                  action="https://assets.mailerlite.com/jsonp/2630673/forms/198351846006327170/subscribe"
                  method="post"
                  target="_blank"
                >
                  <label htmlFor="preview-newsletter-email" className="sr-only">{copy.afterWork.inputLabel}</label>
                  <input
                    id="preview-newsletter-email"
                    type="email"
                    name="fields[email]"
                    required
                    autoComplete="email"
                    placeholder={copy.afterWork.inputLabel}
                  />
                  <input type="hidden" name="ml-submit" value="1" />
                  <input type="hidden" name="anticsrf" value="true" />
                  <button type="submit" className="calm-pill">{copy.afterWork.submit}</button>
                </form>
                <noscript>
                  <a href="https://preview.mailerlite.io/forms/2630673/198351846006327170/share">{copy.afterWork.submit}</a>
                </noscript>
              </>
            )}
          </div>
          {!newsletterHasSubmitted ? (
            <>
              <p className="mt-4 max-w-[500px] text-[13px] leading-[1.5] text-[#949ba8]">
                {copy.afterWork.legalNotice}{' '}
                <Link href={localizedPath(locale, '/privacy-statement/')} className="underline underline-offset-2 hover:text-white">
                  {copy.afterWork.privacyLink}
                </Link>
              </p>
              <p
                className={`mt-2 text-[15px] ${newsletterConsentState === 'error' ? 'text-[#ffb38a]' : 'text-[#b4b9c4]'} ${newsletterConsentState === 'idle' ? 'sr-only' : ''}`}
                role="status"
                aria-live="polite"
              >
                {newsletterConsentState === 'recording'
                  ? copy.afterWork.consentSaving
                  : newsletterConsentState === 'error'
                    ? copy.afterWork.consentError
                    : ''}
              </p>
            </>
          ) : null}
        </div>
      </section>

      <section id="preview-about" className="py-[84px] lg:py-32">
        <div className="calm-wrap lg:flex lg:items-center lg:gap-14">
          <Image
            src="/profile/george-valandis.webp"
            alt={copy.about.imageAlt}
            width={220}
            height={220}
            className="mb-[26px] h-[132px] w-[132px] rounded-full object-cover object-[50%_25%] brightness-[.88] lg:m-0 lg:h-[220px] lg:w-[220px]"
          />
          <div>
            <h2>{copy.about.title}</h2>
            <p className="mt-3.5 max-w-[560px] text-[#b4b9c4]">{copy.about.description}</p>
          </div>
        </div>
      </section>

      <section id="preview-blog" className="pb-[84px] lg:pb-32">
        <div className="calm-wrap">
          <h2>{copy.blog.title}</h2>
          {latestPosts.map((post) => (
            <Link key={post.slug} href={localizedPath(locale, `/blog/${post.slug}/`)} className="group mt-[26px] block">
              <span className="mb-[3px] block text-[14px] text-[#949ba8]">{formatBlogPostDate(post, locale)}</span>
              <h3 className="text-[18px] font-[550] leading-[1.4] transition-colors group-hover:text-[#ff9b59]">{post.title}</h3>
            </Link>
          ))}
          <Link href={localizedPath(locale, '/blog/')} className="calm-link mt-8 inline-block">{copy.blog.viewAll}</Link>
        </div>
      </section>

      <section id="preview-contact" className="pb-[84px] lg:pb-32">
        <div className="calm-wrap">
          <h2>{copy.contact.title}</h2>
          <a href="mailto:info@georgevalandis.com" className="calm-link mt-[18px] inline-block text-[min(20px,5.4vw)]">info@georgevalandis.com</a>
          <div>
            <CalmContactForm locale={locale} openLabel={copy.contact.openForm} />
          </div>
        </div>
      </section>

      <footer className="pb-8 pt-6 text-[14px] text-[#949ba8]">
        <nav className="calm-wrap flex flex-wrap gap-x-6" aria-label="Footer">
          <Link href={localizedPath(locale, '/setup/')} className="py-2.5 hover:text-white">{copy.footer.homeSetup}</Link>
          <Link href={localizedPath(locale, '/imprint/')} className="py-2.5 hover:text-white">{copy.footer.imprint}</Link>
          <Link href={localizedPath(locale, '/privacy-statement/')} className="py-2.5 hover:text-white">{copy.footer.homePrivacy}</Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
            className="py-2.5 hover:text-white"
          >
            {copy.footer.homeCookies}
          </button>
          <Link {...languageLink} className="py-2.5 hover:text-white">
            {locale === 'de' ? 'English' : 'Deutsch'}
          </Link>
        </nav>
      </footer>
    </main>
  );
}
