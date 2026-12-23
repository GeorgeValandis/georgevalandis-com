import ar from './ar';
import da from './da';
import de from './de';
import en from './en';
import es from './es';
import fr from './fr';
import it from './it';
import ja from './ja';
import ko from './ko';
import nl from './nl';
import pt from './pt';
import sv from './sv';
import type { GlanceAwayLandingCopy } from './types';
import zhHans from './zh-hans';
import zhHant from './zh-hant';

export type { GlanceAwayLandingCopy } from './types';

/**
 * One page per App Store language. Regional store variants share a page:
 * fr-FR + fr-CA → fr, es-ES + es-MX → es, en-US → the English page.
 */
export const glanceAwayLocales = [
  { code: 'en', hreflang: 'en', name: 'English', flag: '🇺🇸', ogLocale: 'en_US' },
  { code: 'de', hreflang: 'de', name: 'Deutsch', flag: '🇩🇪', ogLocale: 'de_DE' },
  { code: 'fr', hreflang: 'fr', name: 'Français', flag: '🇫🇷', ogLocale: 'fr_FR' },
  { code: 'es', hreflang: 'es', name: 'Español', flag: '🇪🇸', ogLocale: 'es_ES' },
  { code: 'it', hreflang: 'it', name: 'Italiano', flag: '🇮🇹', ogLocale: 'it_IT' },
  { code: 'pt', hreflang: 'pt', name: 'Português', flag: '🇵🇹', ogLocale: 'pt_PT' },
  { code: 'nl', hreflang: 'nl', name: 'Nederlands', flag: '🇳🇱', ogLocale: 'nl_NL' },
  { code: 'sv', hreflang: 'sv', name: 'Svenska', flag: '🇸🇪', ogLocale: 'sv_SE' },
  { code: 'da', hreflang: 'da', name: 'Dansk', flag: '🇩🇰', ogLocale: 'da_DK' },
  { code: 'ja', hreflang: 'ja', name: '日本語', flag: '🇯🇵', ogLocale: 'ja_JP' },
  { code: 'ko', hreflang: 'ko', name: '한국어', flag: '🇰🇷', ogLocale: 'ko_KR' },
  { code: 'zh-hans', hreflang: 'zh-Hans', name: '简体中文', flag: '🇨🇳', ogLocale: 'zh_CN' },
  { code: 'zh-hant', hreflang: 'zh-Hant', name: '繁體中文', flag: '🇹🇼', ogLocale: 'zh_TW' },
  { code: 'ar', hreflang: 'ar', name: 'العربية', flag: '🇸🇦', ogLocale: 'ar_SA' },
] as const;

export type GlanceAwayLocale = (typeof glanceAwayLocales)[number]['code'];

const copies: Record<GlanceAwayLocale, GlanceAwayLandingCopy> = {
  en,
  de,
  fr,
  es,
  it,
  pt,
  nl,
  sv,
  da,
  ja,
  ko,
  'zh-hans': zhHans,
  'zh-hant': zhHant,
  ar,
};

export function getGlanceAwayLandingCopy(locale: GlanceAwayLocale): GlanceAwayLandingCopy {
  return copies[locale];
}

export function getGlanceAwayLocale(code: string) {
  return glanceAwayLocales.find((locale) => locale.code === code);
}

export function isGlanceAwayLocale(code: string): code is GlanceAwayLocale {
  return glanceAwayLocales.some((locale) => locale.code === code);
}

/** English stays at the original address; every other language gets its own prefix. */
export function glanceAwayLandingPath(locale: GlanceAwayLocale): string {
  return locale === 'en' ? '/apps/glanceaway/' : `/${locale}/apps/glanceaway/`;
}

/** hreflang map for every language version, plus x-default for English. */
export function glanceAwayLandingAlternates(): Record<string, string> {
  return {
    ...Object.fromEntries(
      glanceAwayLocales.map((locale) => [locale.hreflang, glanceAwayLandingPath(locale.code)])
    ),
    'x-default': glanceAwayLandingPath('en'),
  };
}

export function isRtlLocale(locale: GlanceAwayLocale): boolean {
  return locale === 'ar';
}

/** localStorage key holding the language a visitor picked in the menu. */
export const glanceAwayLanguageChoiceKey = 'glanceaway-lang';

/**
 * Inline script for the English page: on a first visit, send the visitor to the
 * page in their browser language. A language picked in the menu always wins,
 * crawlers are left alone, and pages opened directly in a language never move.
 */
export function glanceAwayLanguageRedirectScript(): string {
  const paths = Object.fromEntries(
    glanceAwayLocales.map((locale) => [locale.code, glanceAwayLandingPath(locale.code)])
  );
  return `(function(){try{
if(/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent))return;
if(localStorage.getItem(${JSON.stringify(glanceAwayLanguageChoiceKey)}))return;
var p=${JSON.stringify(paths)},l=navigator.languages||[navigator.language];
for(var i=0;i<l.length;i++){var t=String(l[i]||'').toLowerCase(),b=t.split('-')[0],c=null;
if(b==='zh')c=/hant|tw|hk|mo/.test(t)?'zh-hant':'zh-hans';else if(p[b])c=b;
if(!c)continue;if(c==='en')return;
location.replace(p[c]+location.search+location.hash);return;}
}catch(e){}})();`;
}
